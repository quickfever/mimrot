import fs from 'fs';
import path from 'path';
import zlib from 'zlib';

// Precomputed standard IEEE 802.3 CRC-32 lookup table
const CRC_TABLE = new Uint32Array(256);
for (let i = 0; i < 256; i++) {
  let c = i;
  for (let k = 0; k < 8; k++) {
    c = (c & 1) !== 0 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  }
  CRC_TABLE[i] = c >>> 0;
}

function crc32(buf) {
  let crc = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    crc = CRC_TABLE[(crc ^ buf[i]) & 0xff] ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

const WP_THEME_FILES = [
  'style.css',
  'theme.json',
  'screenshot.png',
  'README.md',
  'functions.php',
  'header.php',
  'footer.php',
  'index.php',
  'single.php',
  'page.php',
  '404.php',
  'comments.php',
  'searchform.php',
  'sidebar-left.php',
  'sidebar-right.php',
  'template-parts/content-card.php',
  'template-parts/content-single.php',
  'inc/heading-fold.php',
  'assets/css/editor-style.css',
  'assets/css/heading-fold.css',
  'assets/js/heading-fold.js',
  'assets/js/main.js',
  'assets/js/toc.js',
];

/**
 * Builds a clean, WordPress-ready ZIP buffer with all theme files under `mimrot/`.
 */
export function buildWordPressThemeZip(rootDir) {
  const localParts = [];
  const centralParts = [];
  let offset = 0;

  for (const relPath of WP_THEME_FILES) {
    const absPath = path.resolve(rootDir, relPath);
    if (!absPath.startsWith(rootDir + path.sep) || !fs.existsSync(absPath)) {
      continue;
    }

    const rawData = fs.readFileSync(absPath);
    const compressedData = zlib.deflateRawSync(rawData, { level: 6 });
    const entryName = Buffer.from(`mimrot/${relPath.replace(/\\/g, '/')}`, 'utf8');
    const checksum = crc32(rawData);

    // Local file header (30 bytes + filename)
    const localHeader = Buffer.alloc(30);
    localHeader.writeUInt32LE(0x04034b50, 0); // Local file header signature
    localHeader.writeUInt16LE(20, 4); // Version needed to extract (2.0)
    localHeader.writeUInt16LE(0, 6); // General purpose bit flag
    localHeader.writeUInt16LE(8, 8); // Compression method: deflate
    localHeader.writeUInt16LE(0, 10); // Mod time
    localHeader.writeUInt16LE(0, 12); // Mod date
    localHeader.writeUInt32LE(checksum, 14);
    localHeader.writeUInt32LE(compressedData.length, 18);
    localHeader.writeUInt32LE(rawData.length, 22);
    localHeader.writeUInt16LE(entryName.length, 26);
    localHeader.writeUInt16LE(0, 28); // Extra field length

    localParts.push(localHeader, entryName, compressedData);

    // Central directory header (46 bytes + filename)
    const centralHeader = Buffer.alloc(46);
    centralHeader.writeUInt32LE(0x02014b50, 0); // Central directory signature
    centralHeader.writeUInt16LE(20, 4); // Version made by
    centralHeader.writeUInt16LE(20, 6); // Version needed
    centralHeader.writeUInt16LE(0, 8); // Flags
    centralHeader.writeUInt16LE(8, 10); // Compression method: deflate
    centralHeader.writeUInt16LE(0, 12); // Mod time
    centralHeader.writeUInt16LE(0, 14); // Mod date
    centralHeader.writeUInt32LE(checksum, 16);
    centralHeader.writeUInt32LE(compressedData.length, 20);
    centralHeader.writeUInt32LE(rawData.length, 24);
    centralHeader.writeUInt16LE(entryName.length, 28);
    centralHeader.writeUInt16LE(0, 30); // Extra length
    centralHeader.writeUInt16LE(0, 32); // Comment length
    centralHeader.writeUInt16LE(0, 34); // Disk number start
    centralHeader.writeUInt16LE(0, 36); // Internal attributes
    centralHeader.writeUInt32LE(0, 38); // External attributes
    centralHeader.writeUInt32LE(offset, 42); // Relative offset of local header

    centralParts.push(centralHeader, entryName);
    offset += localHeader.length + entryName.length + compressedData.length;
  }

  const centralDirectory = Buffer.concat(centralParts);
  const entryCount = centralParts.length / 2;

  // End of central directory record (22 bytes)
  const eocd = Buffer.alloc(22);
  eocd.writeUInt32LE(0x06054b50, 0); // EOCD signature
  eocd.writeUInt16LE(0, 4); // Disk number
  eocd.writeUInt16LE(0, 6); // Start disk
  eocd.writeUInt16LE(entryCount, 8);
  eocd.writeUInt16LE(entryCount, 10);
  eocd.writeUInt32LE(centralDirectory.length, 12);
  eocd.writeUInt32LE(offset, 16);
  eocd.writeUInt16LE(0, 20); // Comment length

  return Buffer.concat([...localParts, centralDirectory, eocd]);
}
