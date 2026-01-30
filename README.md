Este proyecto es un CRUD completo desarrollado con el stack MySQL, Express y React para la gestión de clientes.

📂 Estructura del Proyecto
backend/: Servidor API REST con Express.

frontend/: Interfaz de usuario con React.

db/: Script de creación de la base de datos MySQL.

🛠️ Requisitos e Instalación
1. Base de Datos (MySQL)
Asegúrate de tener XAMPP o MySQL instalado.

Importa el archivo db/schema.sql en tu gestor (phpMyAdmin) para crear la base de datos prueba_tecnica y la tabla clientes.

2. Backend (Express)
Entra a la carpeta: cd backend.

Instala las dependencias: npm install.

Configura el archivo .env (usa como guía el .env.example) con tus credenciales de MySQL.

Inicia el servidor: node src/index.js o npm start.

3. Frontend (React)
Entra a la carpeta: cd frontend.

Instala las dependencias: npm install.

Inicia la aplicación: npm start.

🚀 Funcionalidades
Listado y Búsqueda: Filtrado en tiempo real por nombre o documento.

Creación: Formulario con validaciones (nombre > 3 carac., documento > 6 dígitos).

Edición: Actualización de datos existentes.

Eliminación: Borrado de registros con confirmación de usuario.

🧪 Endpoints Principales (Backend)
GET /api/clientes - Listar todos.

POST /api/clientes - Crear nuevo.

PUT /api/clientes/:id - Actualizar por ID.

DELETE /api/clientes/:id - Eliminar por ID.