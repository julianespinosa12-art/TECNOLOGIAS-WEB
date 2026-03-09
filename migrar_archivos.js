const fs = require('fs');
const path = require('path');

const rootDir = __dirname;
const monoDir = path.join(rootDir, 'monolito-principal');
const microDir = path.join(rootDir, 'microservicio-consulta');

// Archivos/Carpetas a mover al monolito
const toMove = ['config', 'controllers', 'models', 'routes', 'index.js', 'package.json', 'package-lock.json'];

// Función para copiar recursivamente
const copyRecursiveSync = function(src, dest) {
  const exists = fs.existsSync(src);
  const stats = exists && fs.statSync(src);
  const isDirectory = exists && stats.isDirectory();
  if (isDirectory) {
    if (!fs.existsSync(dest)) fs.mkdirSync(dest);
    fs.readdirSync(src).forEach(function(childItemName) {
      copyRecursiveSync(path.join(src, childItemName), path.join(dest, childItemName));
    });
  } else {
    fs.copyFileSync(src, dest);
  }
};

// Mover al monolito (copiamos primero para no romper, luego borramos después)
for (const item of toMove) {
    const srcPath = path.join(rootDir, item);
    const destPath = path.join(monoDir, item);
    if (fs.existsSync(srcPath)) {
        copyRecursiveSync(srcPath, destPath);
        console.log(`Copiado ${item} a monolito-principal`);
    }
}

// Para el microservicio, necesitamos una base reducida: model/etapa, cliente, tipo, univ, proyecto y config/database
copyRecursiveSync(path.join(rootDir, 'config'), path.join(microDir, 'config'));
copyRecursiveSync(path.join(rootDir, 'models'), path.join(microDir, 'models'));

// Borrar archivos originales del root que ya pasaron al monolito (Limpieza)
const deleteRecursiveSync = function(p) {
    if (fs.existsSync(p)) {
        if (fs.lstatSync(p).isDirectory()) {
            fs.readdirSync(p).forEach(file => deleteRecursiveSync(path.join(p, file)));
            fs.rmdirSync(p);
        } else {
            fs.unlinkSync(p);
        }
    }
};

// Borramos originales para que la vista quede limpia
for (const item of toMove) {
    deleteRecursiveSync(path.join(rootDir, item));
}

console.log('Migración de archivos completada.');
