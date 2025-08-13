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

//Utilizando comandos customizados do cypress, ou seja, crio funcoes que usarei no meu proprio teste, otimizando codigo
Cypress.Commands.add("createTask", (taskName = "") => {
  //Para nao usar o nome todo completo, eu crio um 'alias' ou seja, atalho, e usarei com @nome dele
  cy.visit("/");
  cy.get('input[placeholder="Add a new Task"]').as("inputTask");

  //foi para poder mandar o comando sem preencher nada e validar o campo obrigatorio
  // ou seja, podemos passar o createTask sem manda parametro, ou seja, nao preenchera o campo com nada
  if (taskName != "") {
    cy.get("@inputTask").type(taskName);
  }

  cy.contains("button", "Create").click();
});

//Comando especial para deletar item
Cypress.Commands.add("removeTaskByName", (taskName) => {
  cy.request({
    url: Cypress.env("apiUrl") + "/helper/tasks",
    method: "DELETE",
    body: { name: taskName },
  }).then((response) => {
    expect(response.status).to.eq(204);
  });
});

Cypress.Commands.add("postTaskCreate", (task) => {
  cy.request({
    url: Cypress.env("apiUrl") + "/tasks",
    method: "POST",
    body: task,
  }).then((response) => {
    expect(response.status).to.eq(201);
  });
});

Cypress.Commands.add("isRequired", (targetMessage) => {
  //Vou até o input que quero validar
  //depois uso o invoke pois a msg de erro nao é de html e sim do browser
  //depois uso o prop, pois digo que quero a propriedade de validacao de messagem
  //depois uso o should para pegar o text e vejo  em seguida com o expect se tem o que eu queria junto com o  to.eq(text)
  cy.get("@inputTask")
    .invoke("prop", "validationMessage")
    .should((text) => {
      expect(targetMessage).to.eq(text);
    });
});
