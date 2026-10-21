it('First test', () => {
    cy.fixture('persons.json').then(persons => {
        persons.forEach((person) => {
            cy.visit('/')
            cy.contains('Sign up').click()
            cy.get('[placeholder="Username"]').type(person.username)
            cy.get('[placeholder="Email"]').type('12')
            cy.get('[placeholder="Password"]').type('12')
            cy.contains('button', 'Sign up').click()
            if (person.errorIsDisplayed) {
                cy.get('.error-messages').should('contain.text', person.errorMessage)
            } else {
                cy.get('.error-messages').should('not.contain.text', person.errorMessage)
            }
        });
    });
});
