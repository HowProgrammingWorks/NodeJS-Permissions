'use strict';

const permissionMode = !!(
  process.permission &&
  typeof process.permission.has === 'function'
);

if (!permissionMode) {
  console.log('Permission model: off → full access (no restrictions)');
} else {
  console.log('Permission model: on → access is deny-by-default');
}

console.log('Hello, permission model!');
