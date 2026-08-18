const fs = require('fs');
const path = require('path');
const https = require('https');
const crypto = require('crypto');

const componentsDir = path.join(__dirname, 'src', 'components');
const imagesDir = path.join(__dirname, 'public', 'images');

if (!fs.existsSync(imagesDir)) {
  fs.mkdirSync(imagesDir, { recursive: true });
}

function downloadImage(url, dest) {
  return new Promise((resolve, reject) => {
    https.get(url, (response) => {
      // Handle redirects
      if (response.statusCode === 301 || response.statusCode === 302) {
        return downloadImage(response.headers.location, dest).then(resolve).catch(reject);
      }
      
      if (response.statusCode !== 200) {
        return reject(new Error(`Failed to get '${url}' (${response.statusCode})`));
      }

      const file = fs.createWriteStream(dest);
      response.pipe(file);
      file.on('finish', () => {
        file.close(resolve);
      });
    }).on('error', (err) => {
      fs.unlink(dest, () => {});
      reject(err);
    });
  });
}

async function processFiles() {
  const files = fs.readdirSync(componentsDir).filter(f => f.endsWith('.jsx'));
  
  for (const file of files) {
    const filePath = path.join(componentsDir, file);
    let content = fs.readFileSync(filePath, 'utf8');
    
    // Find all unsplash URLs
    const urlRegex = /https:\/\/images\.unsplash\.com\/[^"'\s]+/g;
    const matches = content.match(urlRegex);
    
    if (matches) {
      console.log(`Processing ${file}... found ${matches.length} images`);
      for (const url of matches) {
        // Create a unique filename based on the URL hash
        const hash = crypto.createHash('md5').update(url).digest('hex').substring(0, 8);
        const filename = `image-${hash}.jpg`;
        const destPath = path.join(imagesDir, filename);
        
        if (!fs.existsSync(destPath)) {
          console.log(`  Downloading ${filename}...`);
          try {
            await downloadImage(url, destPath);
          } catch (e) {
            console.error(`  Failed to download ${url}: ${e.message}`);
            continue;
          }
        }
        
        // Replace in content
        content = content.replace(url, `/images/${filename}`);
      }
      
      fs.writeFileSync(filePath, content);
      console.log(`  Updated ${file}`);
    }
  }
  console.log('Done!');
}

processFiles().catch(console.error);
