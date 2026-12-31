# Inventario de Activos

Este proyecto es una aplicación web pensada para llevar un registro de los activos de TI de una organización. Desde la aplicación se puede consultar qué equipos o recursos están registrados, quién es responsable de cada uno y qué nivel de confidencialidad, integridad y disponibilidad necesitan.

Está desarrollada con React 19, React Router 7, Bootstrap 5 y Vite 8.

## ¿Qué se puede hacer?

La aplicación permite mantener el inventario al día sin tener que editar los datos manualmente:

- Registrar nuevos activos, modificar los que ya existen y eliminarlos cuando corresponda.
- Comprobar que los campos obligatorios estén completos y que no se repitan los códigos de los activos.
- Validar direcciones IP tanto en formato IPv4 como IPv6.
- Buscar activos usando cualquiera de sus campos. La búsqueda no distingue entre mayúsculas, minúsculas ni letras con tilde.
- Consultar desde la página de inicio cuántos activos hay según su estado.

Por ahora, la información se guarda en el `localStorage` del navegador. Esto significa que no hay una base de datos ni un servidor compartido: cada navegador mantiene su propio inventario. Ten en cuenta que los datos pueden perderse al borrar la información del sitio o del navegador.

## Cómo ejecutar el proyecto

Primero necesitas tener instalado [Node.js](https://nodejs.org/). La versión debe ser 20.19 o superior, o bien 22.12 o superior.

Con Node.js instalado, clona el repositorio y entra a la carpeta del proyecto:

```bash
git clone <url-del-repositorio>
cd inventario-activos
```

Instala las dependencias:

```bash
npm install
```

Y levanta la aplicación en modo desarrollo:

```bash
npm run dev
```

Vite mostrará una dirección en la terminal. Normalmente puedes abrir la aplicación desde `http://localhost:5173`.

## Otros comandos disponibles

Además de iniciar el servidor de desarrollo, hay algunos comandos útiles para trabajar con el proyecto:

| Comando | Para qué sirve |
| --- | --- |
| `npm run dev` | Inicia la aplicación en modo desarrollo. |
| `npm run build` | Genera la versión lista para producción en la carpeta `dist/`. |
| `npm run preview` | Permite probar localmente la versión compilada. |
| `npm run lint` | Revisa el código con Oxlint para detectar posibles problemas. |

## Organización del código

La mayor parte del código de la aplicación está dentro de `src/`. Está separado por responsabilidades para que sea más fácil encontrar cada parte:

```text
src/
├── components/   Páginas, menú, formulario y tabla
├── hooks/        useActivos: lectura y guardado del inventario
├── utils/        Definición de campos, validación y búsqueda
├── App.jsx       Configuración de las rutas
└── main.jsx      Punto de entrada de la aplicación
```
