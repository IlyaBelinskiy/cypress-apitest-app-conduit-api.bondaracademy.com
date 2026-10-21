it('First test', () => {
    cy.fixture('accounts.json').then(accounts => {
        accounts.forEach((account) => {
            cy.visit('/')
            cy.contains('Sign up').click()
            cy.get('[placeholder="Username"]').type(account.username)
            cy.get('[placeholder="Email"]').type(account.email)
            cy.get('[placeholder="Password"]').type(account.password)
            cy.contains('button', 'Sign up').click()
            if (account.usernameErrorIsDisplayed) {
                cy.get('.error-messages').should('contain.text', account.usernameErrorMessage)
            } else {
                cy.get('.error-messages').should('not.contain.text', account.usernameErrorMessage)
            }
            if (account.emailErrorIsDisplayed) {
                cy.get('.error-messages').should('contain.text', account.emailErrorMessage)
            } else {
                cy.get('.error-messages').should('not.contain.text', account.emailErrorMessage)
            }
            if (account.passwordErrorIsDispalyed) {
                cy.get('.error-messages').should('contain.text', account.passwordErrorMessage)
            } else {
                cy.get('.error-messages').should('not.contain.text', account.passwordErrorMessage)
            }
        });
    });
});