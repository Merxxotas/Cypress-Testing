describe("Serie de tests: Login en Practicetest", () => {
  beforeEach(() => {
    // Ir a la página de login antes de cada test
    cy.visit("https://practicetestautomation.com/practice-test-login/");
  });

  it("Test 1: Login exitoso", () => {
    // Escribir el nombre de usuario student en el campo de Nombre de usuario
    cy.get("#username").type("student");
    // Escribir la contraseña Password123 en el campo de Contraseña
    cy.get("#password").type("Password123");
    // Click en el botón Submit usando el ID del botón
    cy.get("#submit").click();
    // Verificar que la nueva URL sea: practicetestautomation.com/logged-in-successfully/
    cy.url().should(
      "include",
      "practicetestautomation.com/logged-in-successfully/"
    );
    // Verificar que la página contenga el texto esperado: ('Congratulations' o 'successfully logged in')
    cy.contains("Logged In Successfully").should("be.visible");
    cy.contains("Congratulations student. You successfully logged in!").should(
      "be.visible"
    );
    // cy.screenshot("test1-login-exitoso"); // Toma un screenshot, esta línea se comentará ya que cada vez que se ejecuta el test, el screenshot se sobreescribe
  });

  it("Test 1.1: Login exitoso con credenciales válidas - sin ID del botón", () => {
    // Escribir el nombre de usuario student en el campo de Nombre de usuario
    cy.get("#username").type("student");
    // Escribir la contraseña Password123 en el campo de Contraseña
    cy.get("#password").type("Password123");
    // Click en el botón Submit sin usar el ID del botón
    // cy.contains("Submit").click(); // Otra forma de hacer click sin usar el ID del botón (buscando el texto del botón)
    // cy.get(".btn").click(); // Otra forma de hacer click sin usar el ID del botón (clase del botón)
    // cy.xpath("/html/body/div/div/section/section/div[1]/button").click(); // Otra forma de hacer click sin usar el ID del botón (usando XPath), NOTA: para usar XPath se necesita instalar un plugin adicional, se instala con el comando: npm install cypress-xpath --save-dev y luego se debe agregar la línea require('cypress-xpath'); en el archivo cypress/support/e2e.js
    // cy.xpath("//*[@id='submit']").click(); // Otra manera de xPath, usando el atributo id del botón
    // cy.get("#form > button").click(); // Otra forma, usando el atributo del botón
    cy.get(".btn").should("be.visible").click(); // Selecciona el botón de tipo <button> (mira si está visible) y hace clic en él
    // Verificar que la nueva URL sea: practicetestautomation.com/logged-in-successfully/
    cy.url().should(
      "include",
      "practicetestautomation.com/logged-in-successfully/"
    );
    // Verificar que la página contenga el texto esperado: ('Congratulations' o 'successfully logged in')
    cy.contains("Logged In Successfully").should("be.visible");
    cy.contains("Congratulations student. You successfully logged in!").should(
      "be.visible"
    );
    // cy.screenshot("test1.1-login-exitoso-no-ID-boton"); // Toma un screenshot, esta línea se comentará ya que cada vez que se ejecuta el test, el screenshot se sobreescribe
  });

  it("Test 2: Deslogueo exitoso", () => {
    // Escribir el nombre de usuario student en el campo de Nombre de usuario
    cy.get("#username").type("student");
    // Escribir la contraseña Password123 en el campo de Contraseña
    cy.get("#password").type("Password123");
    // Click en el botón Submit usando xPath
    cy.xpath("/html/body/div/div/section/section/div[1]/button").click();
    // Verificar que cuando se de click en el botón para logearse, la URL cambie a: practicetestautomation.com/logged-in-successfully/
    cy.url().should(
      "include",
      "practicetestautomation.com/logged-in-successfully/"
    );
    // Verificar que la página contenga el texto esperado: ('Congratulations' o 'successfully logged in')
    cy.contains("Logged In Successfully").should("be.visible");
    cy.contains("Congratulations student. You successfully logged in!").should(
      "be.visible"
    );
    // Verificar que el botón Cerrar sesión esté visible en la nueva página
    cy.get("a.wp-block-button__link")
      .should("be.visible")
      .and("contain.text", "Log out");
    // Click en el botón Cerrar sesión (mediante la clase del botón)
    cy.get(".wp-block-button__link").click();
    // Verificar que la nueva URL sea: practicetestautomation.com/practice-test-login/
    cy.url().should(
      "include",
      "practicetestautomation.com/practice-test-login/"
    );
    // cy.screenshot("test2-deslogeo-exitoso");
  });
  it("Test 3: Login fallido", () => {
    // Escribir el nombre de usuario incorrectUser en el campo de Nombre de usuario
    cy.get("#username").type("incorrectUser");
    // Escribir la contraseña Password123 en el campo de Contraseña
    cy.get("#password").type("Password1239");
    // Click en el botón Submit
    cy.get("#submit").click();

    // Verificar que se muestre el mensaje de error
    cy.get("#error").should("be.visible");
    // Verificar que el texto del mensaje de error sea "Your username is invalid!"
    cy.get("#error").should("contain.text", "Your username is invalid!");
    // cy.screenshot("test2-login-fallido-username"); // Toma un screenshot, esta línea se comentará ya que cada vez que se ejecuta el test, el screenshot se sobreescribe
  });

  it("Test 4: Login fallido (carácteres especiales)", () => {
    // Escribir el nombre de usuario "kjsbdfjwebifu298724___@@@´+{}}``" en el campo de Nombre de usuario
    cy.get("#username").type("kjsbdfjwebifu298724___@@@´+{}}``");
    // Escribir la contraseña "fjsbfu2384239420++~~@__" en el campo de Contraseña
    cy.get("#password").type("fjsbfu2384239420++~~@__");
    // Click en el botón Submit
    cy.get("#submit").click();
    // Verificar que se muestre el mensaje de error
    cy.get("#error").should("be.visible");

    // Verificar que el texto del mensaje de error sea "Your username is invalid!"
    cy.get("#error").should("contain.text", "Your username is invalid!");
    // cy.screenshot("Test3-login-fallido-caracteres-especiales"); // Toma un screenshot, esta línea se comentará ya que cada vez que se ejecuta el test, el screenshot se sobreescribe
  });

  it("Test 5: Cargar los datos de ingreso de usuario desde fixtures, e ingresar", () => {
    cy.fixture("user").then((data) => {
      // Verificar mensaje en el formulario de login
      cy.contains(data.Msgs.mainpage).should("be.visible");
      // Ingresar el nombre de usuario
      cy.get("#username").type(data.Validuser.username);
      // Ingresar la contraseña
      cy.get("#password").type(data.Validuser.password);
      // Click en el botón Submit
    });
    cy.get("#submit").click();
    cy.fixture("user").then((data) => {
      // Verificar que la nueva URL sea: practicetestautomation.com/logged-in-successfully/
      cy.url().should(
        "include",
        "practicetestautomation.com/logged-in-successfully/"
      );
      // Verificar que la página contenga el texto esperado: ('Congratulations' o 'successfully logged in')
      cy.contains(data.Msgs.sessionsing).should("be.visible");
    });
  });

  it("Test 6: Login exitoso (usando comando personalizado)", () => {
    cy.login_exitoso();
  });

  it("Test 7: Deslogueo exitoso (usando comando personalizado)", () => {
    cy.cerrar_sesion();
  });
});
