# Clase 2 – NPM en la práctica real con Node.js y Express

## Objetivo de la clase

Comprender el uso profesional de NPM en proyectos reales, gestionando dependencias y scripts para un flujo de desarrollo eficiente con Node.js y Express.

## Repaso breve

NPM permite inicializar proyectos, gestionar dependencias y ejecutar scripts personalizados mediante el archivo package.json. En proyectos reales no se sube la carpeta node_modules al repositorio, solo package.json y package-lock.json.

## Dependencias y DevDependencias

Las dependencias son librerías necesarias para que la aplicación funcione en producción. Se instalan con npm install nombre-paquete y se registran en la sección dependencies del package.json. Un ejemplo típico es Express.

Las devDependencies son herramientas usadas solo durante el desarrollo, como nodemon o eslint. Se instalan con npm install nombre-paquete --save-dev y se registran en la sección devDependencies.

Ejemplo de instalación:

```bash
npm install express
npm install nodemon --save-dev
```

Ejemplo en package.json:

"dependencies": {
"express": "^4.18.2"
}

"devDependencies": {
"nodemon": "^3.0.2"
}

## Scripts de NPM

Los scripts permiten definir comandos personalizados que se ejecutan con npm run.

Ejemplo básico:

"scripts": {
"start": "node app.js"
}

Ejemplo para desarrollo con nodemon:

"scripts": {
"start": "node app.js",
"dev": "nodemon app.js"
}

Ejecución:

```bash
npm run start
npm run dev
```

## Aplicación práctica con Express

Archivo app.js:

```js
const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.send('Servidor Express ejecutándose con NPM');
});

app.listen(3000, () => {
  console.log('Servidor activo en puerto 3000');
});
```

app.get('/', (req, res) => {
res.send('Servidor Express ejecutándose con NPM');
});

app.listen(3000, () => {
console.log('Servidor activo en puerto 3000');
});

El servidor se ejecuta utilizando el script npm run dev, permitiendo reinicios automáticos al modificar el código.

## package-lock.json

El archivo package-lock.json registra las versiones exactas de cada dependencia instalada. Garantiza que todos los miembros del equipo trabajen con las mismas versiones y evita inconsistencias entre entornos.

Regla fundamental: el archivo package-lock.json sí se sube al repositorio, la carpeta node_modules no.

Al clonar un proyecto, basta ejecutar npm install para reconstruir todo el entorno.

## Versionado semántico

Las versiones siguen el formato MAJOR.MINOR.PATCH. El número mayor indica cambios incompatibles, el menor nuevas funcionalidades compatibles y el parche correcciones de errores.

Ejemplo:

"express": "^4.18.2"

El símbolo ^ permite actualizar versiones menores y parches sin romper compatibilidad.

## Buenas prácticas con NPM

Utilizar scripts en lugar de comandos manuales. Separar dependencias de producción y desarrollo. No modificar node_modules manualmente. Usar archivo .gitignore.

Ejemplo de .gitignore:

```txt
node_modules/
.env
```

## Flujo profesional de trabajo

Clonar el repositorio, ejecutar npm install y levantar el proyecto con npm run dev.

````bash
git clone repositorio
npm install
npm run dev

````

Este es el flujo estándar en entornos profesionales.

## Actividad práctica
Crear un proyecto Node con npm init. Instalar Express como dependencia. Instalar nodemon como devDependency. Configurar un script dev. Crear un servidor básico con una ruta raíz. Ejecutar el proyecto usando npm run dev.

## Cierre
NPM es una herramienta clave para el desarrollo profesional con Node.js. Permite controlar dependencias, automatizar tareas y asegurar estabilidad entre entornos de desarrollo y producción.

