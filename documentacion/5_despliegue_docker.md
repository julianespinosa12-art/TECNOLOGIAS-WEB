# Guía de Despliegue en Docker y Docker Hub

Esta guía detalla el proceso para construir las imágenes de la aplicación monolítica y el microservicio desacoplado de consulta, y cómo orquestarlos mediante `docker-compose`. Además, se indican los comandos necesarios para publicar estas imágenes en Docker Hub tal como lo requiere el caso de estudio.

---

## 1. Orquestación Local con Docker Compose

El proyecto ahora cuenta con un archivo `docker-compose.yml` en la raíz. Este orquestador levantará simultáneamente:
*   **Asesorías Monolito** en el puerto HTTP `4000`. Contiene todos los procesos de creación/edición (POST, PUT, GET de catálogos).
*   **Asesorías Microservicio Consulta** en el puerto HTTP `4001`. Contiene estrictamente el proceso `GET /api/proyectos` para soportar la mayor demanda de usuarios.

### Comando para arrancar el entorno:
Asegúrate de tener Docker Engine/Desktop ejecutándose y en la terminal posicionada en la raíz del proyecto ejecuta:

```bash
docker-compose up --build
```
*(Nota: Requiere que haya un archivo `.env` en el mismo nivel para pasar la variable real de `MONGODB_URI` a los contenedores)*.

---

## 2. Subiendo Imágenes a Docker Hub

El requerimiento del estudio indica que se deben montar las imágenes resultantes en Docker Hub. Para realizarlo, sigue estos pasos:

### 2.1 Iniciar sesión en Docker Hub
Abre tu terminal y autentícate con tus credenciales:
```bash
docker login
```

### 2.2 Construcción y Etiquetado (`Build & Tag`)
Debemos construir de manera independiente cada contenedor y etiquetarlo (Tag) con el nombre de tu usuario de Docker Hub. 

*Reemplaza `<tu_usuario>` con tu username real de Docker Hub.*

**Para el Monolito:**
```bash
cd monolito-principal
docker build -t <tu_usuario>/asesorias-monolito:latest .
```

**Para el Microservicio:**
```bash
cd ../microservicio-consulta
docker build -t <tu_usuario>/asesorias-consulta:latest .
```

### 2.3 Subida (`Push`)
Una vez construidas las imágenes locales con las etiquetas correctas, se empujan a los repositorios públicos de tu cuenta.

```bash
docker push <tu_usuario>/asesorias-monolito:latest
docker push <tu_usuario>/asesorias-consulta:latest
```

## 3. Entregables Finales
Para tu revisión final académica, el proyecto ahora contiene:
1.  **Imágenes subidas a Docker Hub** (realizable con los comandos de la sección 2).
2.  **Archivo `docker-compose.yml`** (listo en la raíz del proyecto para orquestar el despliegue).
3.  **Código Modularizado** (Separación física de `monolito-principal` y `microservicio-consulta`).
4.  Esta y otras **documentaciones detalladas** en la carpeta `documentacion`.
