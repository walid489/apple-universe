import * as fs from 'fs';
import * as path from 'path';

const rootDir = process.cwd();
const sourceImg = path.join(rootDir, 'src', 'assets', 'images', 'osiris_logo_1781117776969.png');
const publicDir = path.join(rootDir, 'public');

// Ensure the public directory exists
if (!fs.existsSync(publicDir)) {
  fs.mkdirSync(publicDir, { recursive: true });
  console.log('Created public directory');
}

// Copy source image to the assets destinations
const targets = [
  path.join(publicDir, 'favicon.png'),
  path.join(publicDir, 'favicon.ico'),
  path.join(publicDir, 'apple-touch-icon.png')
];

if (fs.existsSync(sourceImg)) {
  for (const target of targets) {
    fs.copyFileSync(sourceImg, target);
    console.log(`Successfully copied logo to: ${target}`);
  }
} else {
  console.error(`Source image at ${sourceImg} was not found!`);
}

