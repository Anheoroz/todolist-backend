# Backend API - Node.js + Express Generator

## Descripción

Backend desarrollado con Node.js utilizando Express Generator.  
El proyecto expone servicios REST y está estructurado siguiendo buenas prácticas para escalabilidad y mantenimiento.

---

# Requisitos Previos

Antes de ejecutar el proyecto, asegúrate de tener instalado:

- Node.js (versión 18 o superior recomendada)
- npm (incluido con Node.js)

Verifica las versiones instaladas:

```bash
node -v se utilizo version Node.js v22.16.0
npm -v
```

---

# Instalación del Proyecto

## 1. Clonar el repositorio

```bash
git clone <URL_DEL_REPOSITORIO>
```

## 2. Ingresar a la carpeta del proyecto

```bash
cd nombre-del-proyecto
```

## 3. Instalar dependencias

```bash
npm install
```

---

> Modifica los valores según tu entorno local o servidor.

---

# Ejecutar el Proyecto

## Modo desarrollo

```bash
npm run dev
```

## Modo estándar

```bash
npm start
```

La aplicación estará disponible en:

```bash
http://localhost:3000
```

---

# Scripts Disponibles

```bash
npm start       # Ejecuta el servidor
npm run dev     # Ejecuta el servidor en modo desarrollo
npm test        # Ejecuta pruebas
```

---

# Estructura del Proyecto

```bash
├── app.js
├── bin/
├── routes/
├── controllers/
├── services/
├── middlewares/
├── models/
├── public/
├── views/
├── package.json
└── README.md
```

---

# Recomendaciones

- Utilizar Postman para probar los endpoints.
- Mantener las variables sensibles dentro del archivo `.env`.
- No subir el archivo `.env` al repositorio.
- Ejecutar lint y pruebas antes de realizar merge.

---

# Instalación de Nuevas Dependencias

## Dependencias normales

```bash
npm install nombre-paquete
```

## Dependencias de desarrollo

```bash
npm install -D nombre-paquete
```

---

# Detener el Servidor

Presiona:

```bash
CTRL + C
```

---

# Tecnologías Utilizadas

- Node.js
- Express.js
- Express Generator
- npm

---

# Autor

Estudiante Desarrollador De Universidad Galileo Hector Orozco