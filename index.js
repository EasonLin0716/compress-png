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
          console.log(`  原始大小: ${(inputSize / 1024).toFixed(2)} KB`);
          console.log(`  壓縮後: ${(outputSize / 1024).toFixed(2)} KB`);
          console.log(`  減少: ${reduction}%\n`);
        } catch (error) {
          console.error(`✗ 處理 ${file} 時發生錯誤:`, error.message);
        }
      } else {
        fs.copyFileSync(inputPath, outputPath);
        console.log(`✓ ${file} (直接複製)\n`);
      }
    }

    console.log('所有檔案處理完成！');
  } catch (error) {
    console.error('發生錯誤:', error.message);
  }
}

processFiles();
