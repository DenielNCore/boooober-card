const fs = require('fs');
const path = require('path');
const assert = require('assert');

const root = __dirname;

function mustExist(relativePath) {
  const fullPath = path.join(root, relativePath);
  assert.ok(fs.existsSync(fullPath), `Missing file: ${relativePath}`);
}

mustExist('index.html');
mustExist('src/main.jpg');
mustExist('src/maria.jpeg');
mustExist('src/cats.jpeg');
mustExist('src/friends.jpeg');
mustExist('src/slavik.jpeg');

const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
assert.ok(html.includes('З Днем народження, Микито Слободяне!'), 'Missing birthday heading');
assert.ok(html.includes('./src/main.jpg'), 'Main image is not referenced');
assert.ok(html.includes('Марічка'), 'Maria mention is missing');
assert.ok(html.includes('Котики'), 'Cats mention is missing');
assert.ok(html.includes('Друзі'), 'Friends mention is missing');
assert.ok(html.includes('Славік'), 'Slavik mention is missing');

console.log('All checks passed. Card looks ready.');
