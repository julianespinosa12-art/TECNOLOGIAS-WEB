const pako = require('pako');
const fs = require('fs');
const https = require('https');

function getKrokiUrl(text) {
  const data = Buffer.from(text, 'utf8');
  const compressed = pako.deflate(data, { level: 9 });
  const result = Buffer.from(compressed).toString('base64')
                   .replace(/\+/g, '-')
                   .replace(/\//g, '_');
  return `https://kroki.io/mermaid/png/${result}`;
}

function downloadImage(url, filename) {
  return new Promise((resolve, reject) => {
    https.get(url, (response) => {
      if (response.statusCode >= 400) {
          return reject(new Error(`Failed with status ${response.statusCode}: ${url}`));
      }
      const file = fs.createWriteStream(filename);
      response.pipe(file);
      file.on('finish', () => {
        file.close(resolve);
      });
    }).on('error', reject);
  });
}

(async () => {
  try {
    const d1 = fs.readFileSync('1_arquitectura.mmd', 'utf8');
    const d2 = fs.readFileSync('2_flujo_peticion.mmd', 'utf8');
    const d3 = fs.readFileSync('3_estructura.mmd', 'utf8');

    console.log("Downloading 1...");
    await downloadImage(getKrokiUrl(d1), '1_arquitectura.png');
    console.log("Downloading 2...");
    await downloadImage(getKrokiUrl(d2), '2_flujo_peticion.png');
    console.log("Downloading 3...");
    await downloadImage(getKrokiUrl(d3), '3_estructura.png');
    console.log("✅ Images generated successfully.");
  } catch (e) {
    console.error(e);
  }
})();
