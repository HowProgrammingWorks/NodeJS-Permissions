'use strict';

const { parentPort } = require('node:worker_threads');

const main = () => {
  parentPort.postMessage('worker ok');
};

main();
