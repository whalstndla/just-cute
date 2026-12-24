const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const { animals, faces } = require('../faces');

const scriptPath = path.join(__dirname, '..', 'just-cute.js');

test('동물 25종으로 서로 다른 얼굴 1000개를 만든다', () => {
  assert.equal(animals.length, 25);
  assert.equal(faces.length, 1000);
  assert.equal(new Set(faces).size, 1000);
});

test('모든 얼굴은 출력 가능한 ASCII 문자만 쓴다', () => {
  for (const face of faces) assert.match(face, /^[\x20-\x7e\n]+$/);
});

test('눈 자리 표시가 밑그림마다 한 쌍씩 있다', () => {
  for (const { name, lines } of animals) {
    assert.equal(lines.join('').replace(/[^12]/g, ''), '12', name);
  }
});

test('실행하면 얼굴 하나를 출력하고, 반복하면 결과가 달라진다', () => {
  const outputs = Array.from({ length: 10 }, () =>
    execFileSync(process.execPath, [scriptPath], { encoding: 'utf8' }),
  );
  for (const output of outputs) assert.ok(faces.includes(output.slice(1, -2)));
  assert.ok(new Set(outputs).size > 1);
});
