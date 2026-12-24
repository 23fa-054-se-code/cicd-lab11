const assert = require('assert');
const greet = require('./logic');
assert.strictEqual(greet('Ali'), 'Hello Ali, CI/CD is working!');
console.log('Test passed');
