# DevOps Final - Hola Mundo con CI/CD

Practica final de DevOps: aplicacion web "Hola Mundo" con pruebas unitarias, contenedor Docker y pipeline CI/CD con GitHub Actions desplegado en Render.

## Enlaces

- Aplicacion en produccion (Render): https://devops-final-hola-mundo.onrender.com
- Imagen en Docker Hub: https://hub.docker.com/r/adonis33/devops-final-hola-mundo
- Repositorio: https://github.com/Adonis2233/devops-final-hola-mundo

## Tecnologias

- Node.js 20 y Express
- Jest y Supertest (pruebas unitarias)
- Docker
- GitHub Actions
- Docker Hub
- Render

## Estructura

    app.js          Aplicacion Express (ruta GET /)
    server.js       Arranque del servidor
    app.test.js     Prueba unitaria
    Dockerfile      Imagen de la aplicacion
    .github/workflows/ci-cd.yml   Pipeline CI/CD

## Ejecutar en local

    npm install
    npm start

Abrir http://localhost:3000

## Pruebas unitarias

    npm test

## Docker

    docker build -t devops-final-hola-mundo .
    docker run -p 3000:3000 devops-final-hola-mundo

O usar la imagen publicada:

    docker run -p 3000:3000 adonis33/devops-final-hola-mundo:latest

## Pipeline CI/CD

Cada `git push` a la rama `main` ejecuta tres jobs en orden:

1. **test**: instala dependencias (`npm ci`) y ejecuta las pruebas unitarias.
2. **docker**: construye la imagen y la sube a Docker Hub (tags `latest` y SHA del commit).
3. **deploy**: dispara el despliegue en Render mediante un Deploy Hook.

Si las pruebas fallan, no se sube la imagen ni se despliega.

### Secrets requeridos en GitHub

- `DOCKERHUB_USERNAME`
- `DOCKERHUB_TOKEN`
- `RENDER_DEPLOY_HOOK`
