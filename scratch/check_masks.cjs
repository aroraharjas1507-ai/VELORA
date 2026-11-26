const fs = require('fs');
const crypto = require('crypto');

const lines = fs.readFileSync('scratch/maison_spec.md', 'utf8').split(/\r?\n/);
const masks = {};
for (const line of lines) {
  const m = line.match(/^-\s*`([a-z0-9]+)`:\s*`(data:image\/png;base64,[^`]+)`/i);
  if (m) {
    masks[m[1]] = m[2];
    const h = crypto.createHash('md5').update(m[2]).digest('hex');
    console.log(m[1], 'len:', m[2].length, 'md5:', h);
  }
}
console.log('Total masks found:', Object.keys(masks).length);
