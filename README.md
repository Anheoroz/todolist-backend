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

# Conexión del Backend a MongoDB Atlas

Esta guía explica el proceso estándar para conectar un backend desarrollado en Node.js/Express a MongoDB Atlas utilizando Mongoose.

## 1. Crear un Cluster en MongoDB Atlas

1. Ingresar a MongoDB Atlas.
2. Crear una cuenta o iniciar sesión.
3. Crear un nuevo cluster.
4. Seleccionar el plan gratuito o la configuración deseada.
5. Esperar a que el cluster termine de aprovisionarse.

---

## 2. Crear un Usuario de Base de Datos

Dentro de MongoDB Atlas:

1. Ir a **Database Access**.
2. Hacer clic en **Add New Database User**.
3. Definir:
   - Usuario
   - Contraseña
4. Asignar permisos adecuados (normalmente Read and Write).

Este usuario será utilizado por el backend para autenticarse.

---

## 3. Configurar el Acceso de Red

Dentro de MongoDB Atlas:

1. Ir a **Network Access**.
2. Hacer clic en **Add IP Address**.
3. Configurar acceso:
   - Para desarrollo: `0.0.0.0/0` (permite cualquier IP)
   - Para producción: permitir solo IPs autorizadas

Esto permite que el backend pueda conectarse al cluster.

---

## 4. Obtener la Cadena de Conexión

Dentro del cluster:

1. Hacer clic en **Connect**.
2. Seleccionar **Drivers**.
3. Copiar la cadena de conexión.

Ejemplo:

mongodb+srv://usuario:password@cluster0.mongodb.net/miBase?retryWrites=true&w=majority

Reemplazar:
- `usuario`
- `password`
- `miBase`

---

## 5. Instalar Mongoose

Dentro del proyecto backend:

npm install mongoose

Mongoose es el ODM que permite trabajar con MongoDB desde Node.js.

---

## 6. Crear Variables de Entorno

Crear un archivo `.env` en la raíz del proyecto.

Ejemplo:

MONGO_URI=mongodb+srv://usuario:password@cluster0.mongodb.net/miBase?retryWrites=true&w=majority
DATABASE=MONGODB
PORT=3002

¿Por qué usar `.env`?
- Evita exponer credenciales en el código
- Facilita la configuración
- Mejora la seguridad

---

## 7. Cargar Variables de Entorno

Al inicio de la aplicación (`app.js` o `server.js`):

require('dotenv').config();

Esto carga las variables del archivo `.env` en `process.env`.

---

## 8. Crear el Archivo de Conexión a la Base de Datos

Estructura recomendada:

config/db.js

Ejemplo:

const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB connected successfully');
    } catch (err) {
        console.error('MongoDB connection error:', err);
        process.exit(1);
    }
};

module.exports = connectDB;

Responsabilidades:
- Establecer conexión con MongoDB
- Manejar errores de conexión
- Detener la aplicación si la base de datos no está disponible

---

## 9. Inicializar la Conexión en el Backend

Dentro de `app.js` o `server.js`:

const connectDB = require('./config/db');

connectDB();

Esto asegura que la conexión se realice cuando el backend se inicie.

---

## 10. Verificar la Conexión

Ejecutar el backend:

npm start

Salida esperada en consola:

MongoDB connected successfully

Si falla:
- Revisar usuario y contraseña
- Revisar `MONGO_URI`
- Confirmar acceso de red
- Confirmar que el cluster esté activo

---

## 11. Crear Modelos con Mongoose

Ejemplo:

models/task.js

const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true
    },
    description: {
      type: String,
      required: true
    },
    dueDate: {
      type: Date,
      required: true
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model('Task', taskSchema);

Objetivo:
- Definir la estructura de datos
- Validar información
- Relacionar colecciones de MongoDB con modelos del backend

---

## 12. Utilizar Modelos en las Rutas

Ejemplo:

const Task = require('../models/task');

router.get('/getTask', async (req, res) => {
    try {
        const tasks = await Task.find({});
        return res.status(200).json(tasks);
    } catch (error) {
        return res.status(500).json({
            error: error.message
        });
    }
});

Esto permite que la API interactúe con MongoDB.

---

## 13. Buenas Prácticas

1. Nunca guardar credenciales directamente en el código.
2. Usar variables de entorno.
3. Separar la lógica de conexión en `config/db.js`.
4. Usar `async/await` con `try/catch`.
5. Validar datos antes de guardar.
6. Mantener los schemas dentro de `/models`.
7. Mantener la lógica de rutas separada en `/routes`.
8. Restringir IPs en producción.
9. Nunca subir `.env` a GitHub.

Agregar `.env` a `.gitignore`:

.env

---

## Estructura Recomendada del Proyecto

project-root/
│
├── app.js
├── package.json
├── .env
├── config/
│   └── db.js
├── models/
│   └── task.js
├── routes/
│   └── tasks.js
└── node_modules/

---

## Resumen

Flujo general:

Inicio del Backend
   -> Cargar .env
   -> Inicializar Mongoose
   -> Conectar a MongoDB Atlas
   -> Cargar modelos
   -> Exponer rutas API

Esta es una estructura profesional y estándar para integrar un backend en Express con MongoDB Atlas.

# Autor

Estudiante Desarrollador De Universidad Galileo Hector Orozco