# Guía Avanzada de Arquitectura y Replicación del Backend

Este documento ofrece una visión ampliada y gráfica sobre el funcionamiento interno de nuestra API REST, con el objetivo de facilitar su mantenimiento, escalabilidad y comprensión integral.

---

## 1. Arquitectura General y Tecnologías Principales

El proyecto sigue una arquitectura Cliente-Servidor clásica fundamentada en JavaScript (Node.js) y bases de datos NoSQL (MongoDB).

![Diagrama de Arquitectura](./1_arquitectura.png)

### Explicación del Diagrama
1. **Cliente**: Puede ser un navegador web, una aplicación móvil o una herramienta de pruebas como Postman / Insomnia. Este genera peticiones HTTP bajo la arquitectura REST.
2. **Servidor Express.js**: Recibe la petición, verifica hacia qué "ruta" va dirigida y ejecuta controladores específicos. Actúa como el puente principal.
3. **Mongoose ODM**: Es una librería que usamos para traducir la lógica y objetos de código JavaScript en consultas nativas que MongoDB entienda. Facilita la validación y estructura.
4. **Base de Datos MongoDB**: En este caso está alojada en la nube (MongoDB Atlas). Aquí se guardan, consultan, actualizan y borran todos los registros. La comunicación entre Atlas y nuestro servidor se da vía TCP/IP encriptada.

---

## 2. Flujo Interno de una Petición (Request Lifecycle)

Es crucial entender qué pasa en el interior del código cuando alguien visita o hace "fetch" a una ruta (por ejemplo, `/api/test`).

![Diagrama Flujo de Peticiones](./2_flujo_peticion.png)

### Explicación del Ciclo
1. **Request (Petición)**: Ingresa al servidor por el puerto `4000`.
2. **Middleware CORS**: Antes de tocar cualquier lógica, este componente revisa si el dominio del cual proviene la petición tiene permiso de comunicarse con la API. Esencial para evitar bloqueos del navegador.
3. **Middleware JSON Parser**: Lee el cuerpo de la petición (el *body*) y lo convierte en un objeto manipulable en JavaScript (`req.body`).
4. **Enrutador**: Identifica si es la ruta de test, la ruta de usuarios u otra.
5. **Modelos Mongoose**: En caso de necesitar interactuar con la BDD, se invoca un modelo (ej. `Universidad`). El modelo ejecuta la operación en Atlas.
6. **Response HTTP**: Finalmente, el servidor envía un JSON de vuelta con un código de estado (ej. 200 OK, 404 No encontrado, 500 Error).

---

## 3. Estructura y Organización del Proyecto

El proyecto está diseñado pensando en escalar, por ello, el código no está mezclado en un solo lugar.

![Estructura de Carpetas](./3_estructura.png)

### Detalle de Carpetas y Archivos Clave
*   **`config/database.js`**: Aísla por completo la lógica de intento de conexión y logueo de errores hacia MongoDB.
*   **`models/universidad.js`**: Define las reglas, campos obligatorios y tipos de datos (String, Number, Date, etc.) que estructurarán los documentos a guardar en la base de datos para la entidad Universidades.
*   **`documentacion/`**: Este espacio guarda archivos legibles, diagramas y exportables en Word o Markdown para referencias del equipo.
*   **`.env`**: Archivo supremamente delicado. No debe subirse a GitHub, porque guarda la cadena de conexión real donde se encuentra el usuario y la contraseña de la base de datos.
*   **`index.js`**: El archivo principal que orquesta e integra los componentes descritos arriba.
*   **`package.json`**: El registro maestro que indica qué dependencias (Mongoose, Express, Cors) necesita descargar el sistema con `npm install`.

Con este nivel de detalle visual y técnico, cualquier desarrollador puede entender la infraestructura adoptada e incorporar rápidamente nuevas características al proyecto.
