import assert from 'node:assert/strict';
import { existsSync, statSync } from 'node:fs';

const images = {
  'west-bay-pools': 'assets/jonathon-dunford.png',
  'bmi-imaging': 'assets/bmi-imaging.png',
  'abundant-mines': 'assets/abundant-mines.png',
  'glass-therapy': 'assets/dave-scribani.jpg',
  'honey-rock': 'assets/trey-honeyrock.png',
  'lord-studio': 'assets/austin-lord.png',
  'paychex': 'assets/paychex.png'
};

for (const [slug, source] of Object.entries(images)) {
  const sourceBytes = statSync(source).size;

  for (const width of [480, 960]) {
    for (const format of ['webp', 'avif']) {
      const output = `assets/img/cases/${slug}-${width}.${format}`;
      assert.ok(existsSync(output), `${output} must exist`);
      const outputBytes = statSync(output).size;

      assert.ok(outputBytes > 0, `${output} must not be empty`);
      assert.ok(
        outputBytes < sourceBytes,
        `${output} (${outputBytes} bytes) must be smaller than ${source} (${sourceBytes} bytes)`
      );
    }
  }
}

const lordStudio960Webp = statSync('assets/img/cases/lord-studio-960.webp').size;
assert.ok(
  lordStudio960Webp < 500 * 1024,
  `Lord Studio 960 WebP (${lordStudio960Webp} bytes) must be below 500 KB`
);

console.log('Case image QA passed.');
