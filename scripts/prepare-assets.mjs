import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const root = process.cwd();
const sourceRoot = path.join(root, 'images');
const artworkDir = path.join(root, 'public', 'images', 'artwork');
const brandDir = path.join(root, 'public', 'images', 'brand');

const artworkAssets = [
  ['portraits', 'boy study.jpg', 'boy-study', 1400],
  ['portraits', 'Amelia.jpg', 'amelia', 1400],
  ['portraits', 'Nicole.jpg', 'nicole', 1400],
  ['portraits', 'Arthur.jpg', 'arthur', 1400],
  ['portraits', "Sarah's Eye.jpg", 'sarahs-eye', 1400],
  ['portraits', 'Jenny.jpg', 'jenny', 1400],
  ['portraits', 'Nobpoleon.jpg', 'nobpoleon', 1400],
  ['portraits', 'Dr Wynitia.jpeg', 'dr-wynitia', 1600],
  ['still life', 'cupcake.jpg', 'cupcake', 1400],
  ['still life', 'DOF-study.jpg', 'dof-study', 1600],
  ['still life', 'pastelpear.jpg', 'pastel-pear', 1600],
  ['still life', 'selfiepear-cor.jpg', 'selfie-pear', 1400],
  ['still life', 'thesilence.jpg', 'the-silence', 1600],
  ['still life', 'too much to pear.jpg', 'too-much-to-pear', 1600],
  ['still life', 'Large Grapes.jpg', 'large-grapes', 1400],
  ['still life', 'Bowl of Braeburns.jpg', 'bowl-of-braeburns', 1400],
  ['still life', "Ceci N'est Pas Un Photo.jpg", 'ceci-nest-pas-un-photo', 1400],
  ['still life', 'German Jug.jpg', 'german-jug', 1400],
  ['still life', "Jean d'Arc.jpg", 'jean-darc', 1400],
  ['still life', 'Captian Scott.jpg', 'captian-scott', 1400],
  ['still life', 'Orange Pumpkin.jpg', 'orange-pumpkin', 1400],
  ['still life', 'The Big Apple.png', 'the-big-apple', 1600],
  ['still life', "Kid's Boots.jpeg", 'kids-boots', 1600],
  ['still life', 'Still life with gourds.jpeg', 'still-life-with-gourds', 1600],
  ['still life', 'Rocha Pear.jpeg', 'rocha-pear', 1600],
  ['miniatures', 'pankhurst.jpg', 'pankhurst', 1400],
  ['miniatures', 'tesla.jpg', 'tesla', 1400],
  ['miniatures', 'wilde.jpg', 'wilde', 1400],
  ['miniatures', 'woolfe.jpg', 'woolfe', 1400]
].map(([folder, filename, name, width]) => ({
  name,
  src: path.join(sourceRoot, folder, filename),
  dir: path.join(artworkDir, folder === 'still life' ? 'still-lifes' : folder),
  width
}));

const brandAssets = [
  {
    name: 'tom-mulliner-monogram',
    src: 'G:/++++YEARLY WORKS++++/===2019===/MY LOGO MONOGRAM/hard black logo-large - Copy.png',
    dir: brandDir,
    width: 512
  }
];

const assets = [...brandAssets, ...artworkAssets];

await fs.mkdir(artworkDir, { recursive: true });
await fs.mkdir(brandDir, { recursive: true });

const missing = [];

for (const asset of assets) {
  try {
    await fs.access(asset.src);
    await sharp(asset.src)
      .rotate()
      .resize({ width: asset.width, withoutEnlargement: true })
      .webp({ quality: 82, effort: 5 })
      .toFile(path.join(asset.dir, `${asset.name}.webp`));
    console.log(`created ${asset.name}.webp`);
  } catch {
    missing.push(`${asset.name}: ${asset.src}`);
    console.warn(`missing ${asset.name}: ${asset.src}`);
  }
}

if (missing.length > 0) {
  console.warn('\nSome source images were not found. The site still builds, but those artworks need replacement assets:');
  for (const item of missing) console.warn(`- ${item}`);
}
