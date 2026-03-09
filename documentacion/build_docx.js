const fs = require('fs');
const marked = require('marked');
const HTMLToDOCX = require('html-to-docx');
const path = require('path');

// Leer archivo Markdown
const mdContent = fs.readFileSync(path.join(__dirname, 'guia_avanzada.md'), 'utf-8');

// Convertir Markdown a HTML
// Reemplazar rutas relativas de imágenes por tags HTML válidos para docx
let html = marked.parse(mdContent);

// Intentar ajustar las imágenes si es necesario
// markdown-to-html ya crea <img src="./archivo.png">, que el paquete html-to-docx debería poder leer.

(async () => {
    try {
        console.log("Iniciando conversión de Markdown a Word...");
        
        const fileBuffer = await HTMLToDOCX(html, null, {
            table: { row: { cantSplit: true } },
            footer: true,
            pageNumber: true,
            title: "Guía Avanzada de Arquitectura",
            description: "Documentación del proyecto backend."
        });

        // Guardar archivo docx
        const outputPath = path.join(__dirname, 'Documentacion_Arquitectura.docx');
        fs.writeFileSync(outputPath, fileBuffer);
        
        console.log(`Documento Word generado exitosamente en: ${outputPath}`);
    } catch (err) {
        console.error("Error generando el documento DOCX:", err);
    }
})();
