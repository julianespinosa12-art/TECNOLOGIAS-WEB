# Guía Paso a Paso: Replicación del Proyecto Backend

Este documento detalla de manera estructurada y secuencial todos los pasos que se han realizado para construir la API REST actual. El objetivo de esta guía es permitir la replicación exacta de este proyecto y su configuración en cualquier otro entorno de trabajo.

---

## 1. Requisitos Previos
Antes de iniciar, el nuevo entorno debe contar con:
*   [Node.js](https://nodejs.org/es/) instalado.
*   Una cuenta y clúster activo en **MongoDB Atlas** (o una instancia local de MongoDB).
*   Un editor de código (ej. VS Code).

---

## 2. Inicialización del Proyecto
1. Crea una carpeta vacía para el proyecto (ej. `PROYECTOS DE ASCESORIAS`) y ábrela en la terminal.
2. Inicializa un proyecto de Node.js, lo cual generará el archivo `package.json`:
   ```bash
   npm init -y
   ```

---

## 3. Instalación de Dependencias
Instala los paquetes esenciales y necesarios que componen el núcleo de la aplicación:
```bash
npm install express mongoose dotenv cors
```
*   **express**: Framework principal para levantar el servidor web y manejar rutas.
*   **mongoose**: Herramienta (ODM) para modelar y consultar la base de datos de MongoDB fácilmente.
*   **dotenv**: Permite cargar e inyectar variables de entorno desde un archivo secreto `.env`.
*   **cors**: Middleware de seguridad que permite realizar solicitudes entre diferentes dominios en el navegador.

---

## 4. Estructura de Directorios
Crea la siguiente estructura de carpetas en la raíz de tu proyecto para mantener una arquitectura limpia (MVC - Model, View, Controller):
*   `config/`: Para almacenar configuraciones (ej. Base de datos).
*   `models/`: Para los esquemas de datos (MongoDB schemas).
*   `documentacion/`: Para manuales y guías del proyecto (como este archivo).

*(Opcionales para futuros pasos: `routes/` y `controllers/` para modularizar los endpoints de la API).*

---

## 5. Configuración de Variables de Entorno (`.env`)
En la raíz del proyecto, crea un archivo oculto llamado estrictamente `.env`. Aquí se definirán las credenciales sensibles y la configuración del puerto donde correrá el servidor.

**Contenido del `.env`:**
```env
PORT=4000
MONGODB_URI=TU_CADENA_DE_CONEXION_DE_MONGO_Y_USUARIO
```
*(Importante: Asegúrate de no compartir o subir el `.env` a repositorios públicos de Git)*.

---

## 6. Configuración de Conexión a Base de Datos
En la carpeta `config`, se creó un archivo llamado `database.js` para gestionar la conexión a MongoDB usando `mongoose`. Este módulo importa el URI oculto del `.env` y exporta una función que intenta conectarse atravez de `mongoose.connect()`.

---

## 7. Creación de Modelos de Datos
Dentro de la carpeta `models`, se definen las estructuras que tendrán nuestras colecciones en MongoDB. 

**Ejemplo: `models/universidad.js`**
Se creo un esquema de _Universidad_ exigiendo los campos obligatorios: `nombre`, `direccion`, y `telefono`.
```javascript
const { Schema, model } = require('mongoose');

const UniversidadSchema = new Schema({
    nombre: {
        type: String,
        required: [true, 'El nombre de la universidad es obligatorio']
    },
    direccion: {
        type: String,
        required: [true, 'La dirección es obligatoria']
    },
    telefono: {
        type: String,
        required: [true, 'El teléfono es obligatorio']
    }
}, {
    timestamps: true // Crea automáticamente 'createdAt' y 'updatedAt' en cada registro
});

module.exports = model('Universidad', UniversidadSchema);
```

---

## 8. Punto de Entrada del Servidor (`index.js`)
En la raíz del proyecto, crea el archivo principal `index.js`. Este ejecuta y levanta toda la lógica:
1.  **Importaciones:** Carga `express`, `cors`, y usa `dotenv` (`require('dotenv').config()`) desde un inicio.
2.  **Base de datos:** Llama la función de conexión desde `config/database.js` para conectar a Mongo al iniciar.
3.  **App Express:** Inicializa `const app = express()`.
4.  **Middlewares:** Habilita opciones universales y permite leer JSON:
    ```javascript
    app.use(cors());
    app.use(express.json());
    ```
5.  **Rutas Básicas:** Se declara una ruta inicial GET en `/api/test` para comprobar que el servidor responde correctamente.
6.  **Arranque (Listen):** Le indica a `app` que asuma el `PORT` predeterminado y escuche peticiones:
    ```javascript
    const PORT = process.env.PORT || 4000;
    app.listen(PORT, () => {
        console.log(`🚀 Servidor ejecutándose en el puerto: ${PORT}`);
    });
    ```

---

## 9. Ejecución y Pruebas
Para levantar el proyecto en el nuevo entorno, simplemente ejecuta el comando de node apuntando al punto de entrada:
```bash
node index.js
```
*Si todo está correcto, deberías ver en consola: `🚀 Servidor ejecutándose en el puerto: 4000` y confirmación de que la base de datos fue enlazada.*
Para probar, abre tu navegador web o un cliente como Postman/Insomnia y haz una preubas GET simple a: `http://localhost:4000/api/test`
