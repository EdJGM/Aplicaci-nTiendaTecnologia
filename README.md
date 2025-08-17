# Aplicación de Tienda de Tecnología

Una aplicación web full-stack desarrollada con React en el frontend y Node.js/Express en el backend para una tienda de productos tecnológicos.

## 📋 Descripción

Esta aplicación permite a los usuarios navegar por diferentes categorías de productos tecnológicos incluyendo celulares, computadores, laptops, tablets, televisores y accesorios. La aplicación cuenta con un sistema de comentarios y suscripciones.

## 🏗️ Estructura del Proyecto

```
Aplication-React/
├── cliente/          # Frontend React
│   ├── public/       # Archivos públicos e imágenes
│   └── src/          # Código fuente React
│       └── Componentes/  # Componentes React
└── servidor/         # Backend Node.js
    ├── server.js     # Servidor Express
    └── database.js   # Configuración de base de datos
```

## 🚀 Tecnologías Utilizadas

### Frontend
- **React** 18.2.0
- **React DOM** 18.2.0
- **React Scripts** 5.0.1
- **CSS3** para estilos

### Backend
- **Node.js**
- **Express** 4.18.2
- **PostgreSQL** (pg 8.11.3)
- **CORS** 2.8.5

### Herramientas de Desarrollo
- **Nodemon** 3.1.0 (desarrollo)

## 📦 Instalación y Configuración

### Prerrequisitos
- Node.js (versión 14 o superior)
- PostgreSQL
- npm o yarn

### Instalación

1. **Clonar el repositorio**
   ```bash
   git clone https://github.com/EdJGM/Aplication-React.git
   cd Aplication-React
   ```

2. **Instalar dependencias del backend**
   ```bash
   cd servidor
   npm install
   ```

3. **Instalar dependencias del frontend**
   ```bash
   cd ../cliente
   npm install
   ```

4. **Configurar la base de datos**
   - Asegúrate de tener PostgreSQL instalado y ejecutándose
   - Configura las credenciales de la base de datos en `servidor/database.js`

## 🎮 Uso

### Desarrollo

1. **Iniciar el servidor backend**
   ```bash
   cd servidor
   npm run dev
   ```
   El servidor se ejecutará en `http://localhost:3001` (puerto por defecto)

2. **Iniciar el cliente React** (en otra terminal)
   ```bash
   cd cliente
   npm start
   ```
   La aplicación se abrirá en `http://localhost:3000`

### Producción

1. **Construir el frontend**
   ```bash
   cd cliente
   npm run build
   ```

2. **Iniciar el servidor**
   ```bash
   cd servidor
   npm start
   ```

## 🌟 Características

- **Navegación por categorías**: Celulares, computadores, laptops, tablets, televisores y accesorios
- **Diseño responsivo**: Optimizado para diferentes dispositivos
- **Sistema de comentarios**: Los usuarios pueden dejar comentarios
- **Suscripciones**: Sistema de suscripción a newsletter
- **Interfaz moderna**: Diseño limpio y profesional
- **API RESTful**: Backend con endpoints organizados

## 📁 Componentes Principales

### Frontend (`cliente/src/Componentes/`)
- `Header.jsx` - Encabezado de la aplicación
- `SecondaryNav.jsx` - Navegación secundaria
- `Article.jsx` - Artículos/contenido principal
- `SeccionesImagenes.jsx` - Secciones de imágenes
- `ProductList.jsx` - Lista de productos
- `Comentarios.jsx` - Sistema de comentarios
- `Info.jsx` - Información adicional
- `Subscription.jsx` - Formulario de suscripción
- `Footer.jsx` - Pie de página

### Backend (`servidor/`)
- `server.js` - Servidor principal Express
- `database.js` - Configuración y conexión a PostgreSQL

## 🎨 Estilos

Los estilos están organizados en archivos CSS específicos:
- `styleContact.css` - Estilos de contacto
- `styleDetaills.css` - Estilos de detalles
- `styleLogin.css` - Estilos de login
- `styleRegister.css` - Estilos de registro
- `stylesPhone.css` - Estilos responsivos móviles

## 🗂️ Recursos

### Imágenes
- Productos organizados por categorías en `cliente/public/Img/`
- Logos y elementos de UI
- Imágenes de redes sociales

## 🤝 Contribuir

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📝 Scripts Disponibles

### Cliente
- `npm start` - Inicia el servidor de desarrollo
- `npm run build` - Construye la app para producción
- `npm test` - Ejecuta las pruebas
- `npm run eject` - Expone la configuración (irreversible)

### Servidor
- `npm start` - Inicia el servidor de producción
- `npm run dev` - Inicia el servidor con nodemon (desarrollo)

## 🐛 Solución de Problemas

### Problemas Comunes

1. **Error de conexión a la base de datos**
   - Verifica que PostgreSQL esté ejecutándose
   - Revisa las credenciales en `database.js`

2. **Error de CORS**
   - Verifica que el middleware CORS esté configurado correctamente
   - Asegúrate de que el frontend y backend estén en los puertos correctos

3. **Dependencias faltantes**
   - Ejecuta `npm install` en ambas carpetas (cliente y servidor)

## 📄 Licencia

Este proyecto es para fines educativos como parte del Tercer Parcial de Programación Web.

## 👥 Autor

**EdJGM** - [GitHub](https://github.com/EdJGM)

---

## 📞 Soporte

Si tienes preguntas o necesitas ayuda, puedes:
- Abrir un issue en GitHub
- Contactar al autor a través de GitHub

---

*Proyecto desarrollado como parte del curso de Programación Web - Octubre-Marzo 2024*