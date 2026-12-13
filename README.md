# Garras del Sabor

Aplicación web de recetas hecha con React (Vite). El repositorio también incluye una API en ASP.NET Core que guarda los datos en archivos XML.

**Sitio publicado:** https://yoselinporras.github.io/GarrasDelSabor/

## Versión estática (GitHub Pages)

El frontend ya no depende de la API para funcionar:

- Los datos de la receta (textos, ingredientes, pasos, logos y términos) están en la clase [`Frontend/src/data/RecetaData.js`](Frontend/src/data/RecetaData.js). Para cambiar el contenido, edita esa clase.
- Las imágenes están en `Frontend/public/Images`.
- El formulario de registro muestra la confirmación, pero no guarda los datos en ningún lado.

Cada vez que se sube algo a la rama `main`, el workflow [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) compila el frontend y lo publica en GitHub Pages.

**Configuración inicial (una sola vez):** en GitHub, entra a **Settings → Pages** y en **Source** elige **GitHub Actions**.

> Si cambias el nombre del repositorio, actualiza también `base` en `Frontend/vite.config.js`.

## Estructura

```
Garras del Sabor/
├── Backend/    API en ASP.NET Core (.NET 8)
└── Frontend/   Sitio web en React + Vite
```

## Requisitos

- [.NET 8 SDK](https://dotnet.microsoft.com/download/dotnet/8.0)
- [Node.js](https://nodejs.org/) 20 o superior (incluye npm)
- Opcional: Visual Studio 2022 para abrir la solución del backend

## Cómo correr el proyecto

Para ver el sitio basta con el frontend (paso 2). El backend es opcional: el frontend ya no lo usa, pero sigue en el repositorio.

### 1. Backend (API, opcional)

```powershell
cd "Backend/Garras del Sabor/Garras del Sabor"
dotnet dev-certs https --trust
dotnet run --launch-profile https
```

- La API queda en `https://localhost:7073` (y `http://localhost:5164`).
- La documentación de Swagger se abre en `https://localhost:7073/swagger`.
- El comando `dotnet dev-certs https --trust` solo hace falta la primera vez, para que el navegador confíe en el certificado de desarrollo.

Con Visual Studio: abre `Backend/Garras del Sabor/Garras del Sabor.sln`, elige el perfil **https** y presiona F5.

### 2. Frontend (sitio web)

```powershell
cd Frontend
npm install
npm run dev
```

El sitio queda en la dirección que muestra Vite en la terminal (normalmente `http://localhost:5173/GarrasDelSabor/`).

## Otros comandos del frontend

| Comando           | Qué hace                                     |
| ----------------- | -------------------------------------------- |
| `npm run build`   | Genera la versión de producción en `dist/`   |
| `npm run preview` | Sirve localmente la versión de producción    |
| `npm run lint`    | Revisa el código con ESLint                  |
