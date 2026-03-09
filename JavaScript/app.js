'use strict';

const fs = require('node:fs/promises');
const http = require('node:http');
const { spawn } = require('node:child_process');
const { Worker } = require('node:worker_threads');

const readJson = async (filePath) => {
  const raw = await fs.readFile(filePath, 'utf8');
  return JSON.parse(raw);
};

const appendLog = async (filePath, line) => {
  await fs.appendFile(filePath, `${line}\n`, 'utf8');
};

const fetchText = (url) =>
  new Promise((resolve, reject) => {
    const req = http.get(url, (res) => {
      let body = '';
      res.setEncoding('utf8');
      res.on('data', (chunk) => {
        body += chunk;
      });
      res.on('end', () => {
        resolve(body);
      });
    });
    req.on('error', reject);
  });

const runChild = () =>
  new Promise((resolve, reject) => {
    const child = spawn(process.execPath, ['-e', 'console.log("child ok")'], {
      stdio: ['ignore', 'pipe', 'pipe'],
    });

    let stdout = '';
    let stderr = '';

    child.stdout.on('data', (chunk) => {
      stdout += chunk.toString();
    });

    child.stderr.on('data', (chunk) => {
      stderr += chunk.toString();
    });

    child.on('close', (code) => {
      if (code === 0) {
        resolve(stdout.trim());
        return;
      }

      reject(new Error(stderr || `child exited with code ${code}`));
    });
  });

const runWorker = () =>
  new Promise((resolve, reject) => {
    const worker = new Worker('./worker.js');

    worker.once('message', resolve);
    worker.once('error', reject);
    worker.once('exit', (code) => {
      if (code !== 0) {
        reject(new Error(`worker exited with code ${code}`));
      }
    });
  });

const hasPermission = (scope, reference) => {
  const permissionApi = process.permission;

  if (!permissionApi || typeof permissionApi.has !== 'function') {
    return true;
  }

  return reference
    ? permissionApi.has(scope, reference)
    : permissionApi.has(scope);
};

const main = async () => {
  try {
    const config = await readJson('./config.json');
    console.log('config loaded');

    if (hasPermission('fs.write', config.logFile)) {
      await appendLog(config.logFile, 'application started');
      console.log('log written');
    } else {
      console.log('log skipped: no fs.write permission');
    }

    if (hasPermission('child')) {
      const childResult = await runChild();
      console.log('child:', childResult);
    } else {
      console.log('child skipped: no child process permission');
    }

    if (hasPermission('worker')) {
      const workerResult = await runWorker();
      console.log('worker:', workerResult);
    } else {
      console.log('worker skipped: no worker permission');
    }

    if (hasPermission('net')) {
      const text = await fetchText(config.apiUrl);
      console.log('fetched bytes:', text.length);
    } else {
      console.log('http skipped: no network permission');
    }
  } catch (error) {
    console.error(error.code || error.name, error.message);
    process.exitCode = 1;
  }
};

main();
