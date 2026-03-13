describe('Auth and Students E2E', () => {
  it('register and login flow', () => {
    cy.intercept('POST', '/api/register', {
      statusCode: 201,
      body: {}
    }).as('register');

    cy.intercept('POST', '/api/login', {
      statusCode: 200,
      body: 'jwt-token'
    }).as('login');

    cy.intercept('GET', '/api/students', {
      statusCode: 200,
      body: []
    }).as('students');

    cy.visit('/register');
    cy.window().then((win) => cy.stub(win, 'alert').as('alert'));

    cy.get('input[formControlName="firstName"]').type('John');
    cy.get('input[formControlName="lastName"]').type('Doe');
    cy.get('input[formControlName="login"]').type('john');
    cy.get('input[formControlName="password"]').type('password');
    cy.contains('button', 'Register').click();

    cy.wait('@register');
    cy.get('@alert').should('have.been.called');

    cy.visit('/login');
    cy.get('input[formControlName="login"]').type('john');
    cy.get('input[formControlName="password"]').type('password');
    cy.contains('button', 'Login').click();

    cy.wait('@login');
    cy.url().should('include', '/students');
    cy.wait('@students');
  });

  it('students CRUD screens with mocked API', () => {
    cy.window().then((win) => {
      win.localStorage.setItem('token', 'jwt-token');
    });

    cy.intercept('GET', '/api/students', {
      statusCode: 200,
      body: [
        { id: 1, firstName: 'Alice', lastName: 'Martin', email: 'alice@mail.com' }
      ]
    }).as('listStudents');

    cy.intercept('GET', '/api/students/1', {
      statusCode: 200,
      body: { id: 1, firstName: 'Alice', lastName: 'Martin', email: 'alice@mail.com' }
    }).as('studentDetail');

    cy.intercept('POST', '/api/students', {
      statusCode: 201,
      body: { id: 2, firstName: 'Bob', lastName: 'Durand', email: 'bob@mail.com' }
    }).as('createStudent');

    cy.intercept('PUT', '/api/students/1', {
      statusCode: 200,
      body: { id: 1, firstName: 'Alice', lastName: 'Durand', email: 'alice.updated@mail.com' }
    }).as('updateStudent');

    cy.intercept('DELETE', '/api/students/1', {
      statusCode: 204,
      body: {}
    }).as('deleteStudent');

    cy.visit('/students');
    cy.wait('@listStudents');
    cy.contains('Alice').should('be.visible');

    cy.contains('Ajouter un étudiant').click();
    cy.get('input[formControlName="firstName"]').type('Bob');
    cy.get('input[formControlName="lastName"]').type('Durand');
    cy.get('input[formControlName="email"]').type('bob@mail.com');
    cy.contains('button', 'Enregistrer').click();
    cy.wait('@createStudent');

    cy.visit('/students/1');
    cy.wait('@studentDetail');
    cy.contains('alice@mail.com').should('be.visible');

    cy.visit('/students/1/edit');
    cy.get('input[formControlName="lastName"]').clear().type('Durand');
    cy.get('input[formControlName="email"]').clear().type('alice.updated@mail.com');
    cy.contains('button', 'Enregistrer').click();
    cy.wait('@updateStudent');

    cy.visit('/students');
    cy.contains('button', 'Supprimer').click();
    cy.wait('@deleteStudent');
  });
});
