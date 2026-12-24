const animals = require('./animals');

// 각 항목의 첫 글자는 왼쪽 눈, 둘째 글자는 오른쪽 눈이다.
const eyePairs = ['oo', '^^', '--', '..', 'OO', '**', '@@', 'uu', '><', '^-'];

const accessories = ['none', 'heart', 'flower', 'bowTie'];

// 눈높이 옆에 붙는 소품
const sideDecorations = { heart: '  <3', flower: '  --<@' };

function drawFace(animal, eyePair, accessory) {
  const eyeLineIndex = animal.lines.findIndex((line) => line.includes('1'));
  const eyeLine = animal.lines[eyeLineIndex];
  const lines = [...animal.lines];

  lines[eyeLineIndex] =
    eyeLine.replace('1', eyePair[0]).replace('2', eyePair[1]) +
    (sideDecorations[accessory] ?? '');

  if (accessory === 'bowTie') {
    // 나비넥타이는 두 눈의 한가운데 아래에 맞춘다.
    const center = (eyeLine.indexOf('1') + eyeLine.indexOf('2')) / 2;
    lines.push(' '.repeat(center - 1) + '>8<');
  }

  return lines.join('\n');
}

// 동물 25종 x 눈 10가지 x 소품 4가지 = 1000개
const faces = animals.flatMap((animal) =>
  eyePairs.flatMap((eyePair) =>
    accessories.map((accessory) => drawFace(animal, eyePair, accessory)),
  ),
);

module.exports = { animals, faces };
