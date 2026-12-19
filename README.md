# Spec2Test sample store

A small shop cart for trying [Spec2Test](https://github.com/krishnachitanyapidugu-sys/spec2test), a Rovo agent
that writes a test for every acceptance criterion of a Jira story. It uses Express, Jest, supertest and Playwright,
and the merge gate pipeline is already in place.

| Branch | What is in it |
|---|---|
| `main` | The cart without tax |
| `feature/cart-gst` | Adds 18% GST and an empty-cart message, with **no acceptance tests**: Spec2Test writes them |

## Try it

You need a Jira Cloud site with Rovo where you are an admin, and a Bitbucket Cloud workspace.

1. **Copy this project to Bitbucket:** open [Import existing code](https://bitbucket.org/repo/import), paste
   `https://github.com/krishnachitanyapidugu-sys/spec2test-sample` as the URL, pick a project, name the repository
   `spec2test-sample` and click **Import repository**. Both branches come along.

   **Then set the main branch**, because Bitbucket may pick `feature/cart-gst`: Repository settings →
   Repository details → **Advanced** → Main branch → `main` → **Save changes**.
2. **Turn on Pipelines:** Repository settings → Pipelines → General → **Enable Pipelines**.
3. **Install and connect Spec2Test** to the new repository: follow
   [Install](https://github.com/krishnachitanyapidugu-sys/spec2test#install-about-10-minutes), steps 1 and 2.
   The default test folders are right.
4. **Connect the merge gate:** on the Spec2Test settings page click **Show merge gate URL**, then save the URL in
   Bitbucket under Repository settings → Pipelines → **Repository variables** as `SPEC2TEST_GATE_URL`, with
   **Secured** ticked.
5. **Create a Jira story** "Cart total with GST" with this description:
   ```
   Acceptance criteria
   - Cart total includes 18% GST
   - GET /api/cart returns the total with GST
   - Empty cart shows "Your cart is empty"
   ```
6. **Open a pull request** with source `feature/cart-gst` and destination `main`. Start the title with your
   story's key, for example `SHOP-9 Cart total with GST`. Its check **Spec2Test: acceptance criteria** turns red: 0 of 3 passing.
7. **Ask the agent:** on the story, open Rovo chat, switch to the **Spec2Test** agent and send
   *"Write the missing acceptance tests for SHOP-9"* (your key). Read the code, reply *"Yes, commit them"* and
   confirm the card.
8. **See it turn green:** in a minute or two the pull request shows 3 of 3 passing. To see the same on the story,
   click the apps icon near its title and choose **Acceptance coverage**.

## Run it locally

```bash
npm ci
npm test
npx playwright install chromium
npm run test:e2e
npm start
```

`npm run test:e2e` reports "No tests found" until Spec2Test has added a browser test.
