# Universo Star Wars

Aplicación web desarrollada con **React, TypeScript y Vite** que permite consultar y gestionar personajes del universo Star Wars, así como administrar usuarios mediante un sistema de autenticación y control de permisos.

## 1. Tecnologías utilizadas

### Frontend
- React
- TypeScript
- Vite
- React Router DOM
- Emotion (CSS-in-JS)
- Fetch API
- Context API de React

### Backend
- Node.js
- Express
- MongoDB
- Mongoose
- Autenticación mediante tokens

## 2. Funcionalidades

### Autenticación
- Registro de usuarios.
- Inicio y cierre de sesión.
- Comprobación de sesiones.
- Rutas protegidas.
- Control de acceso según el rol del usuario.

### Gestión de personajes
- Consultar personajes.
- Buscar personajes.
- Visualizar información de los personajes.
- Crear personajes.
- Editar personajes.
- Eliminar personajes.

### Gestión de usuarios
- Consultar usuarios.
- Crear usuarios.
- Editar usuarios.
- Eliminar usuarios.
- Control de permisos de administrador.

### Otras funcionalidades
- Página de perfil de usuario.
- Página 404 para rutas inexistentes.
- Búsqueda con debounce de 400 milisegundos.
- Navegación mediante React Router.
- Diseño responsive.
- Estilos centralizados mediante Emotion.
- Tema global mediante ThemeProvider.

## 3. Instalación

Para ejecutar el proyecto es necesario tener instalado:

- Node.js
- npm
- MongoDB o acceso a una instancia de MongoDB.

### Clonar el repositorio

```bash
git clone https://github.com/FranMontelongo/A2.3.-Proyecto-de-frontend-utilizando-el-framework-ReactJS.git
```

Entrar en la carpeta del proyecto:

```bash
cd A2.3.-Proyecto-de-frontend-utilizando-el-framework-ReactJS
```

### Instalar dependencias del frontend

```bash
npm install
```

## 4. Configuración

El proyecto utiliza variables de entorno para configurar la conexión con el backend y la base de datos.

### Backend

Crear un archivo `.env` en la carpeta del backend con las siguientes variables:

```env
PORT=3000
NODE_ENV=development
MONGODB_DB=StarWars
CORS_ORIGINS=http://127.0.0.1:5500,http://localhost:5173
```

La conexión a MongoDB debe configurarse con la variable de conexión que utilice el backend.

**Importante:** no subir archivos `.env` con contraseñas, tokens o credenciales a GitHub.

### Frontend

El frontend utiliza un proxy de Vite para comunicarse con el backend mediante la ruta `/api`.

El servidor de desarrollo del frontend utiliza el puerto `5173` y el backend el puerto `3000`.

## 5. Ejecución del proyecto

Es necesario iniciar tanto el backend como el frontend.

### Iniciar el backend

Abrir una terminal, entrar en la carpeta del backend e instalar sus dependencias:

```bash
npm install
```

Iniciar el servidor utilizando el script de desarrollo configurado en su `package.json`.

### Iniciar el frontend

Abrir otra terminal en la carpeta del frontend y ejecutar:

```bash
npm run dev
```

La aplicación estará disponible en:

http://localhost:5173

## 6. Estructura del proyecto

La estructura principal del frontend está organizada de la siguiente manera:

```text
src/
├── components/
│   ├── AuthForm.tsx
│   ├── Layout.tsx
│   ├── UserPanel.tsx
│   ├── PrivateRoute.tsx
│   └── AdminRoute.tsx
│
├── context/
│   └── AuthContext.tsx
│
├── hooks/
│
├── pages/
│   ├── Inicio.tsx
│   ├── Login.tsx
│   ├── Register.tsx
│   ├── Perfil.tsx
│   ├── Personajes.tsx
│   ├── CrearPersonaje.tsx
│   ├── EditarPersonaje.tsx
│   ├── Usuarios.tsx
│   ├── CrearUsuario.tsx
│   ├── EditarUsuario.tsx
│   └── NoEncontrado.tsx
│
├── services/
│
├── styles/
│   ├── theme.ts
│   ├── emotion.d.ts
│   ├── GlobalStyles.tsx
│   ├── Personajes.styles.ts
│   ├── AuthForm.styles.ts
│   ├── Perfil.styles.ts
│   └── UserPanel.styles.ts
│
├── types/
│
├── App.tsx
└── main.tsx
```

El backend se encuentra organizado independientemente del frontend.

## 7. Arquitectura y funcionamiento

La aplicación utiliza una estructura basada en componentes reutilizables, páginas, hooks personalizados, servicios y contextos.

**AuthContext:** centraliza la información del usuario, el token y el estado de autenticación.

**PrivateRoute:** impide el acceso a páginas privadas a usuarios que no hayan iniciado sesión.

**AdminRoute:** restringe las páginas administrativas a usuarios con rol de administrador.

**React Router:** gestiona la navegación entre las diferentes páginas.

**Emotion:** permite definir los estilos mediante componentes estilizados y mantenerlos separados de la lógica de los componentes.

**ThemeProvider:** proporciona un tema global con los colores utilizados en la aplicación.

**Custom Hooks:** permiten reutilizar la lógica de obtención y búsqueda de datos.

## 8. API y comunicación HTTP

El frontend realiza peticiones HTTP al backend mediante Fetch API.

Entre las rutas utilizadas se encuentran:

### Autenticación

- `POST /api/auth/registrar`
- `POST /api/auth/login`
- `POST /api/auth/logout`
- `GET /api/auth/profile`

### Personajes

- `GET /api/StarWars`
- `GET /api/StarWars/:id`
- `POST /api/StarWars`
- `PUT /api/StarWars/:id`
- `DELETE /api/StarWars/:id`

### Usuarios

- `GET /api/usuarios`
- `GET /api/usuarios/:id`
- `POST /api/usuarios`
- `PUT /api/usuarios/:id`
- `DELETE /api/usuarios/:id`

Las operaciones administrativas están protegidas mediante autenticación y control de permisos.

## 9. Autor

Proyecto desarrollado como práctica educativa del módulo de desarrollo frontend utilizando el framework ReactJS.