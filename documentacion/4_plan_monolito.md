# Plan de Implementación: Sistema de Asesorías IUDigital (Monolito Inicial)

Según los requerimientos planteados en el caso de estudio provisto, el objetivo es desarrollar una aplicación monolítica en Node.js y MongoDB con 5 módulos específicos y luego prepararla para Docker.

## Estado Inicial de Requerimientos
| Módulo Requerido | Faltantes |
| :--- | :--- |
| **Universidad** | Faltan las rutas/controladores (listar, crear, editar). |
| **Tipo de Proyecto** | Crear modelo (`nombre`, `fechaCreacion`, `fechaActualizacion`), y rutas. |
| **Cliente** | Crear modelo (`nombre`, `email`, fechas) y rutas. |
| **Etapas** | Crear modelo (`nombre` [anteproyecto, etc.], fechas) y rutas. |
| **Proyecto** | Crear modelo complejo relacionando todo lo anterior (`numero`, `titulo`, `valor`, relaciones ObjectId). |

---

## Estrategia de Implementación

### 1. Modelos (Mongoose Schemas)
Se crean los 4 modelos de datos faltantes en la carpeta `models/`. Todos usan el atributo `timestamps: true` de Mongoose para manejar automáticamente las fechas.

*   **`models/tipoProyecto.js`**: `nombre` (String).
*   **`models/cliente.js`**: `nombre` (String), `email` (String, único).
*   **`models/etapa.js`**: `nombre` (String, enum: anteproyecto, entrega parcial 1, entrega parcial 2, entrega final).
*   **`models/proyecto.js`**: `numero` (String/Number, unique), `titulo` (String), `fechaIniciacion` (Date), `fechaEntrega` (Date), `valor` (Number). Relacionado mediante `ObjectId` con *Cliente*, *TipoProyecto*, *Universidad*, y *Etapa*.

### 2. Controladores y Rutas (API REST)
Se implementan 5 módulos de rutas y controladores para permitir las acciones de **Listar, Crear y Editar (Actualizar)**:
*   `universidad` (GET, POST, PUT)
*   `tipoProyecto` (GET, POST, PUT)
*   `cliente` (GET, POST, PUT)
*   `etapa` (GET, POST, PUT)
*   `proyecto` (GET, POST, PUT) - *Añadiendo `.populate()` en el GET para resolver las relaciones entre tablas.*

### 3. Orquestación e Integración (`index.js`)
El enrutador principal (`index.js`) incorpora todas las rutas bajo prefijos claros, por ejemplo:
*   `/api/universidades`
*   `/api/proyectos`

### 4. Estrategia de Despliegue y Docker
1.  **Construir imágenes Docker (`Dockerfile`)**: Containerizar este proyecto monolítico de Node.js.
2.  **Análisis de Demanda / Desacoplamiento**: Aislar el módulo de **Consulta de Proyectos** (GET) en otra imagen de microservicio por ser el de mayor consumo esperado.
3.  **Docker Compose (`docker-compose.yml`)**: Crear la receta para levantar el monolito original, el microservicio nuevo y las redes necesarias.
