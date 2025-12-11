# PNG Compressor

A simple Node.js tool to compress PNG images using sharp.js. Automatically processes all files in the input folder and outputs compressed PNGs or copies other files to the output folder.

## Features

- **PNG Compression**: Compresses PNG files with high-quality settings
- **Automatic Processing**: Processes all files in the input directory
- **Non-PNG Handling**: Automatically copies non-PNG files without modification
- **Compression Stats**: Shows original size, compressed size, and reduction percentage
- **Fast & Efficient**: Uses sharp.js for high-performance image processing

## Requirements

- Node.js (v14 or higher recommended)
- npm

## Installation

1. Clone or download this repository
2. Install dependencies:

```bash
npm install
```

## Usage

1. Place your PNG images (or any files) in the `input/` folder
2. Run the compression script:

```bash
node index.js
```

3. Find your processed files in the `output/` folder

## Example Output

```
Found 3 file(s), processing...

✓ image1.png
  Original size: 245.67 KB
  Compressed: 123.45 KB
  Reduced: 49.73%

✓ image2.png
  Original size: 512.89 KB
  Compressed: 298.12 KB
  Reduced: 41.87%

✓ document.pdf (copied)

All files processed!
```

## Compression Settings

The tool uses the following sharp.js PNG compression settings:

- **Quality**: 80
- **Compression Level**: 9 (maximum)
- **Adaptive Filtering**: Enabled

These settings provide an optimal balance between file size reduction and image quality.

## Project Structure

```
compress-png/
├── index.js          # Main script
├── package.json      # Project configuration
├── input/            # Place files here for processing
├── output/           # Processed files appear here
└── README.md         # This file
```

## License

MIT
