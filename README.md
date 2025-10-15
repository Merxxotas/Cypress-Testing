>[!IMPORTANT]
>Este repositorio se puede clonar mediante el comando `git clone` e instalar todas sus dependencias mediante `npm install`. Sin embargo, se recomienda recrear el proyecto desde cero para un mejor entendimiento-aprendizaje.

# Cypress: Guía de Introducción

Este repositorio contiene ejemplos y ejercicios para la capacitación en Cypress. A continuación, se presenta una guía introductoria a la herramienta, sus características, ventajas y una comparativa con otras herramientas populares.

## ¿Qué es Cypress?

Cypress es un framework de automatización de pruebas de código abierto, basado en NodeJS, diseñado para facilitar las pruebas en aplicaciones web modernas. Permite realizar:

-   **Pruebas End-to-End (E2E):** Simula interacciones de usuario reales en un navegador.
-   **Pruebas de API:** Verifica la correcta funcionalidad de los servicios web.
-   **Pruebas de Interfaz de Usuario (UI):** Asegura que el frontend de la aplicación se vea y funcione como se espera.

## ¿Por qué usar Cypress?

-   **Fácil Instalación:** La configuración inicial es rápida y sencilla.
-   **Gran Cobertura:** Incluye librerías y compatibilidad con múltiples navegadores.
-   **Popularidad:** Cuenta con una gran comunidad y amplia documentación.
-   **Curva de Aprendizaje Suave:** Ideal para testers manuales que desean incursionar en la automatización.

## Preparando el Entorno

### Requisitos Previos
-   **Node.js:** Asegúrate de tener Node.js instalado. Puedes descargarlo desde [nodejs.org](https://nodejs.org/).
-   **NPM:** Viene incluido con Node.js, pero asegúrate de tener la última versión ejecutando 
```pwsh
npm install -g npm
```

### Instalación de Cypress

Para comenzar a trabajar con Cypress, sigue estos pasos:

1.  **Inicializar el proyecto:**
    ```pwsh
    npm init -y
    ```

2.  **Instalar Cypress:**
    ```pwsh
    npm install cypress --save-dev
    ```

3.  **Verificar la instalación:**
    ```pwsh
    npx cypress -v
    ```

4.  **Abrir Cypress:**
    ```pwsh
    npx cypress open
    ```

## Estructura de Carpetas

Al iniciar Cypress, se crea automáticamente la siguiente estructura de carpetas:

-   `cypress/e2e`: Contiene los archivos de casos de prueba (ej: `spec.cy.js`).
-   `cypress/fixtures`: Almacena datos de prueba, como archivos JSON.
-   `cypress/support`: Permite reutilizar código y comandos personalizados.
-   `cypress/downloads`: Guarda los archivos descargados durante las pruebas.


## Ejecución de tests:
En Cypress se pueden ejecutar los test de dos maneras, por medio de su UI (al usar `npx cypress open`), y por medio de comando de terminal (modo `headless`).

### Modo UI (Gráfico):
1. Usar el comando:
```pwsh
npx cypress open
```
2. Seleccionar que tipo de testing se va a ejecutar (**E2E** o **Component Testing**):
![UI-1](readmeImages/1.png)
3. Seleccionar navegador preferido para ejecutar las pruebas (En este caso se usó el navegador **Firefox**)
![UI-2](readmeImages/2.png)
4. Ver reporte de ejecución (los tests se ejecutan automaticamente, y al ser un modo **Visual**, se podrá ver como se ejecutan los tests de manera interactiva y visual):
![UI-3](readmeImages/8.png)

### Modo Headless (comando de terminal):
Al usar este modo, se omitira todos los pasos visuales, ya que `Cypress` ejecutará los tests en modo `Headless`:

1. Usar el comando:
```pwsh 
npx cypress run --spec ruta-archivos-tests/nombre-archivo.cy.js
```
2. Se ejecutarán los tests que estén escritos en el archivo indicado, bajo [electron](https://www.electronjs.org/docs/latest/). En este modo `headless` no es posible elegir el navegador en que se quiere realizar el test:

![headless1](readmeImages/5.png)
![headless2](readmeImages/6.png)

## Ventajas y Desventajas de Cypress

| Ventajas                               | Desventajas                              |
| -------------------------------------- | ---------------------------------------- |
| Instalación y configuración sencillas. | Solo soporta JavaScript/TypeScript.      |
| Ejecución de pruebas rápida y estable. | No permite la ejecución paralela en múltiples navegadores de forma nativa. |
| Debugging visual e interactivo.        | No soporta navegadores como Safari u Opera. |
| Documentación completa y clara.        | El manejo de iframes y múltiples pestañas puede ser complejo. |

## Cypress vs. Playwright

| Característica       | Cypress                                    | Playwright                               |
| -------------------- | ------------------------------------------ | ---------------------------------------- |
| **Lenguajes**        | JavaScript/TypeScript                      | JavaScript/TypeScript, Python, Java, .NET |
| **Paralelismo**      | Limitado (requiere configuración adicional) | Soportado de forma nativa.               |
| **Navegadores**      | Chrome, Firefox, Edge, Electron            | Chromium, Firefox, WebKit (Safari)       |
| **Arquitectura**     | Se ejecuta en el mismo loop de eventos que la aplicación. | Se comunica con el navegador a través del protocolo de depuración. |
| **Comunidad**        | Grande y consolidada.                      | En crecimiento.                          |

## Cypress vs. Selenium

| Característica   | Cypress                                    | Selenium                                 |
| ---------------- | ------------------------------------------ | ---------------------------------------- |
| **Configuración**| Sencilla y rápida.                         | Compleja y requiere drivers específicos. |
| **Lenguajes**    | JavaScript/TypeScript                      | Java, Python, C#, Ruby, JavaScript, etc. |
| **Velocidad**    | Generalmente más rápido.                   | Puede ser más lento debido a la arquitectura cliente-servidor. |
| **Debugging**    | Interactivo y visual.                      | Menos intuitivo.                         |
| **Framework**    | Todo en uno (framework de aserción, runner, etc.). | Requiere la integración de herramientas de terceros. |


# Explicación de los tests realizados:
El archivo `login.cy.js` contiene una serie de pruebas automatizadas para verificar la funcionalidad de inicio de sesión en una aplicación web. A continuación, se detalla cada prueba:
1. **Test 1: Login exitoso**
   - **Objetivo:** Verificar que un usuario con credenciales válidas pueda iniciar sesión correctamente.
   - **Pasos:**
     - Navegar a la página de inicio de sesión.
     - Ingresar un nombre de usuario y contraseña válidos.
     - Hacer clic en el botón de inicio de sesión.
     - Verificar que se muestre un mensaje de éxito.
2. **Test 1.1: Login exitoso con credenciales válidas - sin ID del botón**
   - **Objetivo:** Verificar que un usuario con credenciales válidas pueda iniciar sesión correctamente sin el ID del botón.
   - **Pasos:**
     - Navegar a la página de inicio de sesión.
     - Ingresar un nombre de usuario y contraseña válidos.
     - Hacer clic en el botón de inicio de sesión:
        - Usar una clase o selector alternativo para el botón.
        - Usar el texto del botón para seleccionarlo.
        - Usar selectores de atributos personalizados.
        - Usar selectores jerárquicos.
        - Usar selector xpath.
     - Verificar que se muestre un mensaje de éxito.
>[!NOTE]
>Para hacer el uso de selectores `xpath`, se tuvo que instalar la dependencia `cypress-xpath` mediante el comando:
>```pwsh
>npm install cypress-xpath --save-dev
>```
>Y luego importarla en el archivo `cypress/support/e2e.js`:
>```javascript
>import 'cypress-xpath';
>```
3. **Test 2: Deslogueo exitoso**
   - **Objetivo:** Verificar que un usuario pueda cerrar sesión correctamente.
   - **Pasos:**
     - Iniciar sesión con credenciales válidas.
     - Hacer clic en el botón de cerrar sesión.
     - Verificar que se muestre un mensaje de éxito.
4. **Test 3: Login fallido**
   - **Objetivo:** Verificar que un usuario con credenciales inválidas no pueda iniciar sesión.
   - **Pasos:**
     - Navegar a la página de inicio de sesión.
     - Ingresar un nombre de usuario y contraseña inválidos.
     - Hacer clic en el botón de inicio de sesión.
     - Verificar que se muestre un mensaje de error.
5. **Test 4: Login fallido (carácteres especiales)**
   - **Objetivo:** Verificar que un usuario con credenciales que contienen caracteres especiales no pueda iniciar sesión.
   - **Pasos:**
     - Navegar a la página de inicio de sesión.
     - Ingresar un nombre de usuario y contraseña con caracteres especiales.
     - Hacer clic en el botón de inicio de sesión.
     - Verificar que se muestre un mensaje de error.

6. **Test 5: Cargar los datos de ingreso de usuario desde fixture (archivos `JSON`)**
   - **Objetivo:** Verificar que un usuario pueda iniciar sesión utilizando datos cargados desde un archivo fixture (esto desde la carpeta `cypress/fixtures`).
   - **Pasos:**
     - Cargar los datos de usuario desde un archivo fixture.
     - Navegar a la página de inicio de sesión.
     - Ingresar el nombre de usuario y contraseña desde el fixture.
     - Hacer clic en el botón de inicio de sesión.
     - Una vez ingresado, verificar que se muestre un mensaje de éxito desde un archivo fixture.
>[!IMPORTANT]
>En este test, se usó el archivo `user.json` que se encuentra en la carpeta `cypress/fixtures`, el cual contiene las credenciales de un usuario válido, usuario inválido, y algunos mensajes comunes que se han usado en estos tests.
7. **Test 6: Login exitoso (usando comando personalizado)**
   - **Objetivo:** Verificar que un usuario con credenciales válidas pueda iniciar sesión correctamente utilizando un comando personalizado.
   - **Pasos:**
     - Definir un comando personalizado en `cypress/support/e2e.js` para realizar el inicio de sesión.
     - Usar este comando en la prueba para iniciar sesión con credenciales válidas.
     - Verificar que se muestre un mensaje de éxito.
>[!IMPORTANT]
>El comando personalizado `cy.login_exitoso()` se define en el archivo `cypress/support/e2e.js` para reutilizar el código de inicio de sesión en múltiples pruebas.
8. **Test 7: Deslogueo exitoso (usando comando personalizado)**
   - **Objetivo:** Verificar que un usuario pueda cerrar sesión correctamente utilizando un comando personalizado.
   - **Pasos:**
     - Definir un comando personalizado en `cypress/support/e2e.js` para realizar el cierre de sesión.
     - Usar este comando en la prueba para cerrar sesión después de iniciar sesión con credenciales válidas.
     - Verificar que se muestre un mensaje de éxito.