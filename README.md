# ExamenProgramacionII

Aplicación móvil desarrollada con React Native, Expo y TypeScript como parte del examen de Programación II.

## Estudiante

Eduardo [tu apellido]
Ingeniería en Sistemas — Programación II

## Descripción

La aplicación está organizada en tres pestañas, cada una con una función distinta:

- Inicio: muestra el nombre de la aplicación y un contador. El contador se maneja con useState y aumenta cada vez que se presiona el botón.
- Estudiantes: muestra una lista con cuatro estudiantes y permite agregar nuevos mediante un botón. La lista también se maneja con useState.
- Estadísticas: muestra la cantidad total de estudiantes registrados en ese momento.

Las pestañas de Estudiantes y Estadísticas comparten la misma lista, así que cuando se agrega un estudiante, el conteo se actualiza automáticamente.

## Tecnologías utilizadas

- React Native con Expo
- TypeScript
- Expo Router para la navegación entre pestañas

## Cómo ejecutar el proyecto

1. Clonar el repositorio y entrar a la carpeta del proyecto.
2. Instalar las dependencias:

   npm install

3. Iniciar la aplicación:

   npm run web

4. Abrir el navegador en la dirección http://localhost:8081

## Estructura del proyecto

Las pantallas están en la carpeta src/app (una por cada pestaña) y el estado compartido de los estudiantes está en src/context.