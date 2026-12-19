'use strict';

const port = Number(process.env.PORT || 3000);
require('./app').listen(port, () => console.log(`http://127.0.0.1:${port}`));
