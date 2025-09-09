 Proyecto Final Backend III
Este es el proyecto final del curso Backend III de Coder House, realizado por **Exequiel Dessole**.
Incluye una API de Node.js Express con módulos de adopción y usuarios, documentada con Swagger, pruebas funcionales y dockerizada.

## Características
- **Módulo de Adopción**: Operaciones CRUD para adopciones de mascotas.
- **Módulo de Usuarios**: Operaciones CRUD para usuarios con documentación Swagger.
- **Documentación Swagger**: Disponible en `/api-docs`.
- **Pruebas Funcionales**: Usando Mocha y Supertest para endpoints de adopción.
- **Soporte Docker**: Aplicación contenerizada para fácil despliegue.

## Instalación
1. Clona el repositorio:
   ```bash
   git clone <url-del-repositorio>
   ```
2. Ingresa a la carpeta del proyecto:
   ```bash
   cd proyecto-backend-iii
   ```
3. Instala las dependencias:
   ```bash
   npm install
   ```

## Ejecutar Localmente
Para iniciar el servidor en el puerto 3000:
```bash
npm start
```
El servidor se ejecutará en `http://localhost:3000`.

## Endpoints de la API
### Adopciones
- `GET /adoption` → Obtener todas las adopciones
- `GET /adoption/:id` → Obtener adopción por ID
- `POST /adoption` → Crear nueva adopción
- `PUT /adoption/:id` → Actualizar adopción
- `DELETE /adoption/:id` → Eliminar adopción

### Usuarios
- `GET /users` → Obtener todos los usuarios
- `GET /users/:id` → Obtener usuario por ID
- `POST /users` → Crear nuevo usuario
- `PUT /users/:id` → Actualizar usuario
- `DELETE /users/:id` → Eliminar usuario

## Pruebas
Ejecuta las pruebas con:
```bash
npm test
```
Las pruebas cubren endpoints principales del módulo de adopciones utilizando Mocha y Supertest.

## Docker
El proyecto incluye soporte para Docker, lo que facilita su despliegue en cualquier entorno.

### Construir Imagen Localmente
```bash
docker build -t exe-dessole/entrega-final-backend3:1.0.0 .
```

### Ejecutar Contenedor Localmente
```bash
docker run -p 3000:3000 exe-dessole/entrega-final-backend3:1.0.0
```

### Acceder a la Imagen en Dockerhub
La imagen está disponible en Dockerhub:
👉 [https://hub.docker.com/r/exe-dessole/entrega-final-backend3](https://hub.docker.com/r/exe-dessole/entrega-final-backend3)

### Descargar y Ejecutar desde Dockerhub
1. Descarga la imagen:
   ```bash
   docker pull exe-dessole/entrega-final-backend3:1.0.0
   ```
2. Ejecuta el contenedor:
   ```bash
   docker run -p 3000:3000 exe-dessole/entrega-final-backend3:1.0.0
   ```

### Subir a Dockerhub (para desarrolladores)
1. Etiqueta la imagen:
   ```bash
   docker tag exe-dessole/entrega-final-backend3:1.0.0 exe-dessole/back3
   ```
2. Sube a Dockerhub:
   ```bash
   docker push exe-dessole/back3
   ```
   > Reemplaza `exe-dessole` con tu nombre de usuario de Dockerhub si es diferente.

### Uso Efectivo del Proyecto con Docker
Una vez que el contenedor esté ejecutándose en el puerto 3000:
- Accede a la aplicación en `http://localhost:3000`.
- Consulta la documentación Swagger en `http://localhost:3000/api-docs` para explorar los endpoints de la API de manera interactiva.
- Utiliza herramientas como Postman o curl para probar los endpoints de adopciones y usuarios.
- Para desarrollo, puedes montar volúmenes si necesitas acceder a archivos locales:
  ```bash
  docker run -p 3000:3000 -v $(pwd):/app exe-dessole/entrega-final-backend3:1.0.0
  ```

## Documentación Swagger
Accede a la documentación de la API en:
👉 `http://localhost:3000/api-docs`
Allí encontrarás todos los endpoints disponibles y podrás probarlos de forma interactiva.

---
✍️ Proyecto desarrollado por **Exequiel Dessole** en el marco del curso **Backend III - CoderHouse**.