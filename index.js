const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const inputDir = path.join(__dirname, 'input');
const outputDir = path.join(__dirname, 'output');

async function processFiles() {
  try {
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }

    if (!fs.existsSync(inputDir)) {
      console.log('input folder does not exist, creating...');
      fs.mkdirSync(inputDir, { recursive: true });
      console.log('Please place files to process in the input folder');
      return;
    }

    const files = fs.readdirSync(inputDir);

    if (files.length === 0) {
      console.log('input folder is empty, no files to process');
      return;
    }

    console.log(`Found ${files.length} file(s), processing...\n`);

    for (const file of files) {
      const inputPath = path.join(inputDir, file);
      const outputPath = path.join(outputDir, file);

      const stat = fs.statSync(inputPath);
      if (!stat.isFile()) {
        continue;
      }

      const ext = path.extname(file).toLowerCase();

      if (ext === '.png') {
        try {
          await sharp(inputPath)
            .png({
              quality: 80,
              compressionLevel: 9,
              adaptiveFiltering: true
            })
            .toFile(outputPath);

          const inputSize = fs.statSync(inputPath).size;
          const outputSize = fs.statSync(outputPath).size;
          const reduction = ((1 - outputSize / inputSize) * 100).toFixed(2);

          console.log(`✓ ${file}`);
          console.log(`  Original size: ${(inputSize / 1024).toFixed(2)} KB`);
          console.log(`  Compressed: ${(outputSize / 1024).toFixed(2)} KB`);
          console.log(`  Reduced: ${reduction}%\n`);
        } catch (error) {
          console.error(`✗ Error processing ${file}:`, error.message);
        }
      } else {
        fs.copyFileSync(inputPath, outputPath);
        console.log(`✓ ${file} (copied)\n`);
      }
    }

    console.log('All files processed!');
  } catch (error) {
    console.error('Error occurred:', error.message);
  }
}

processFiles();
