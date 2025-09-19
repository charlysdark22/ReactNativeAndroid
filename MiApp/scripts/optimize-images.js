const { exec } = require('child_process');
const fs = require('fs');
const path = require('path');

const ASSETS_DIR = path.join(__dirname, '../assets/images');

// Función para optimizar imágenes PNG
function optimizePNG(filePath) {
  return new Promise((resolve, reject) => {
    exec(`pngquant --force --quality=65-80 --skip-if-larger --strip --verbose "${filePath}" --output "${filePath}"`, 
      (error, stdout, stderr) => {
        if (error && error.code !== 98) { // 98 significa que la imagen ya está optimizada
          console.error(`Error optimizing ${filePath}:`, stderr);
          reject(error);
        } else {
          console.log(`Successfully optimized ${filePath}`);
          resolve(stdout);
        }
      });
  });
}

// Procesar todas las imágenes en el directorio de assets
async function optimizeImages() {
  try {
    const files = fs.readdirSync(ASSETS_DIR);
    const pngFiles = files.filter(file => file.toLowerCase().endsWith('.png'));
    
    console.log(`Found ${pngFiles.length} PNG files to optimize...`);
    
    for (const file of pngFiles) {
      const filePath = path.join(ASSETS_DIR, file);
      await optimizePNG(filePath);
    }
    
    console.log('Image optimization complete!');
  } catch (error) {
    console.error('Error during image optimization:', error);
    process.exit(1);
  }
}

// Ejecutar la optimización
optimizeImages();