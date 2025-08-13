/// <reference types="cypress" />
//import { faker } from "@faker-js/faker";

//COMANDOS
//RODAR CYPRESS NO INTERFACE CYPRESS == yarn cypress open
//RODAR CYPRESS NO CLI (LINHA DE COMANDO ) CYPRESS == yarn cypress run
//Para escolher o browser, basta digitar yarn cypress run --chrome

describe("tarefas", () => {
  let testData;

  //Vale ressaltar aqui que o Before é rodado antes, porem é zerada a sessão para cada teste
  before(() => {
    cy.fixture("tasks").then((t) => {
      testData = t;
    });
  });

  //Importante criar contextos, dentro dele terei o codigo do meu teste ou testes em questao
  context("cadastro", () => {
    it("Deve cadastrar uma nova tarefa", () => {
      //Aqui tenho o uso da fixture, nada mais é do que usar dados repetitivos atraves do ficheiro fixture com objeto json
      const taskName = "Ler um livro de cypress";

      //Escrevo uma task no input
      cy.createTask(taskName);
      cy.contains("main div p ", taskName).should("be.visible");
    });

    it("não deve permitir tarefa duplicada", () => {
      const task = testData.dup;
      cy.removeTaskByName(task.name);

      // Dado que eu tenho uma tarefa duplicada
      cy.postTaskCreate(task);

      // Quando faço o cadastro dessa tarefa
      cy.createTask(task.name);

      //Então vejo a mensagem de duplicidade

      cy.get(".swal2-html-container")
        .should("be.visible")
        .should("have.text", "Task already exists!");
    });

    it("campo obrigatório", () => {
      cy.createTask();
      cy.isRequired("This is a required field");
    });
  });

  context("atualização de item", () => {
    it("Deve concluir a tarefa, ou seja, ficar DONE", () => {
      const item = { name: "Estudar Javascript", is_done: false };

      cy.removeTaskByName(item.name);
      cy.postTaskCreate(item);

      cy.visit("/");

      //Ou seja, aqui uso xpath, que é achar um elemento especifico no css html.
      cy.contains("p", item.name)
        .parent()
        .find("button[class*=ItemToggle]")
        .click();

      //Verificando se a tarefa concluida ficou com o nome riscado como deveria.
      cy.contains("p", item.name).should(
        "have.css",
        "text-decoration-line",
        "line-through"
      );
    });
  });

  context("exclusão de item", () => {
    it("Deve excluir a tarefa", () => {
      const item = { name: "Estudar Javascript", is_done: false };

      cy.removeTaskByName(item.name);
      cy.postTaskCreate(item);

      cy.visit("/");

      //Ou seja, aqui uso xpath, que é achar um elemento especifico no css html.
      cy.contains("p", item.name)
        .parent()
        .find("button[class*=ItemDelete]")
        .click();

      //Verificando se a tarefa concluida ficou com o nome riscado como deveria.
      cy.contains("p", item.name).should("not.exist");
    });
  });
});
