# DecorHogar Web

Frontend del proyecto **DecorHogar**, una web corporativa desarrollada como proyecto de portfolio para una empresa de reformas y decoración.

La aplicación muestra información sobre la empresa, servicios, trabajos realizados y un formulario de contacto conectado a una API backend para registrar solicitudes de presupuesto.

## Tecnologías utilizadas

- HTML5
- CSS3
- JavaScript
- Live Server para desarrollo en local

## Funcionalidades

- Página de inicio con presentación de la empresa
- Sección de servicios
- Galería de trabajos realizados
- Formulario de contacto conectado al backend
- Envío de solicitudes de presupuesto a una base de datos MySQL a través de una API REST

## Estructura del proyecto

DecorHogar-Web/
│── css/
│   └── style.css
│── js/
│   └── main.js
│── images/
│── index.html
└── README.md

Cómo ejecutar el proyecto en local
1. Clonar el repositorio
git clone https://github.com/vlorenteg/DecorHogar-Web.git
2. Abrir la carpeta del proyecto
cd DecorHogar-Web
3. Ejecutar con Live Server

Abre el proyecto en Visual Studio Code y ejecuta index.html con la extensión Live Server.

El frontend suele abrirse en una URL como:

http://127.0.0.1:5500
Conexión con el backend

Este frontend envía el formulario de contacto a una API backend que debe estar ejecutándose en local.

La URL usada actualmente en main.js es:

http://localhost:3001/requests

Por tanto, para que el formulario funcione correctamente, el backend debe estar arrancado en ese puerto.

Repositorio del backend

El backend del proyecto se encuentra en:

https://github.com/vlorenteg/DecorHogar-API.git
Estado del proyecto

Proyecto funcional en entorno local con integración completa entre:

frontend
backend
base de datos MySQL
Objetivo del proyecto

Este proyecto ha sido desarrollado como práctica de portfolio para demostrar conocimientos en:

maquetación web
manipulación del DOM con JavaScript
consumo de APIs REST
integración frontend-backend
gestión básica de base de datos con MySQL
Mejoras futuras
Validaciones visuales en el formulario
Mensajes de éxito y error integrados en la interfaz
Panel de administración para visualizar solicitudes
Despliegue online del frontend y backend
Mejoras de accesibilidad y responsive design
Autor

Desarrollado por Valeria Lorente como proyecto de portfolio.