# Garras del Sabor

Aplicación web de recetas con un frontend en React (Vite) y una API en ASP.NET Core que guarda los datos en archivos XML.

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

Hay que levantar primero el backend y luego el frontend, cada uno en su propia terminal.

### 1. Backend (API)

```powershell
cd "Backend/Garras del Sabor/Garras del Sabor"
dotnet dev-certs https --trust
dotnet run --launch-profile https
```

- La API queda en `https://localhost:7073` (y `http://localhost:5164`).
- La documentación de Swagger se abre en `https://localhost:7073/swagger`.
- El comando `dotnet dev-certs https --trust` solo hace falta la primera vez, para que el navegador confíe en el certificado de desarrollo.

Con Visual Studio: abre `Backend/Garras del Sabor/Garras del Sabor.sln`, elige el perfil **https** y presiona F5.

> El frontend llama a la API en `https://localhost:7073`, así que el backend tiene que correr con el perfil **https**.

### 2. Frontend (sitio web)

```powershell
cd Frontend
npm install
npm run dev
```

El sitio queda en la dirección que muestra Vite en la terminal (normalmente `http://localhost:5173`).

## Otros comandos del frontend

| Comando           | Qué hace                                     |
| ----------------- | -------------------------------------------- |
| `npm run build`   | Genera la versión de producción en `dist/`   |
| `npm run preview` | Sirve localmente la versión de producción    |
| `npm run lint`    | Revisa el código con ESLint                  |
