// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })

// -- This is a parent command --
Cypress.Commands.add("login_exitoso", () => {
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
});

// -- This is a child command --
Cypress.Commands.add("cerrar_sesion", () => {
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
  cy.url().should("include", "practicetestautomation.com/practice-test-login/");
});
