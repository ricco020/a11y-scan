const assert = require('node:assert/strict');
const { publicOrigin } = require(process.argv[2]);
assert.equal(publicOrigin('https://siteaccesscheck.com'), 'https://siteaccesscheck.com');
assert.equal(publicOrigin('https://siteaccesscheck.com/path?x=1'), 'https://siteaccesscheck.com');
for (const bad of [undefined, '', 'http://localhost:3119', 'http://siteaccesscheck.com', 'https://localhost', 'garbage'])
  assert.equal(publicOrigin(bad), 'https://siteaccesscheck.com');
console.log('Public origin: HTTPS only, no localhost, safe fallback OK');
