# Brote | Tienda de plantas

Proyecto final de React + Vite. Tienda de plantas, macetas y accesorios.

## Instalación

```bash
npm install
npm run dev
```

## Funcionalidades

- Catálogo de productos y filtro por categoría.
- Vista de detalle de cada producto.
- Carrito con agregado, eliminación y total.
- Inicio de sesión de administración con Firebase Authentication.
- Rutas protegidas para el panel de administración.
- Alta de productos: validación del formulario, carga de imagen a ImgBB y guardado en Firestore.

## Datos e imágenes

El catálogo inicial está en `public/data/products.json` y las imágenes locales en `public/img/plantas/`. Si la colección `products` de Firestore tiene documentos, se muestran esos productos; si está vacía o no se puede consultar, se utiliza el catálogo local.

## Administración

La administración necesita la configuración de Firebase del curso, un usuario habilitado en Firebase Authentication y permisos de lectura/escritura en la colección `products` de Firestore. La carga de imágenes requiere una API key válida de ImgBB en `src/services/uploadImage.js`.
