const testData = [
    {
        username: '12',
        email: '12',
        password: '12',
        usernameErrorMessage: 'username is too short (minimum is 3 characters)',
        emailErrorMessage: 'email is invalid',
        passwordErrorMessage: 'password is too short (minimum is 8 characters)',
        usernameErrorIsDisplayed: true,
        emailErrorIsDisplayed: true,
        passwordErrorIsDispalyed: true
    },
    {
        username: '123',
        email: 'test@xyz.com',
        password: '12345678',
        usernameErrorMessage: 'username',
        emailErrorMessage: 'email',
        passwordErrorMessage: 'password',
        usernameErrorIsDisplayed: false,
        emailErrorIsDisplayed: false,
        passwordErrorIsDispalyed: false
    },
    {
        username: '12345678901234567890',
        email: '@xy',
        password: '12345678901234567890',
        usernameErrorMessage: 'username',
        emailErrorMessage: 'email',
        passwordErrorMessage: 'password',
        usernameErrorIsDisplayed: false,
        emailErrorIsDisplayed: false,
        passwordErrorIsDispalyed: false
    },
    {
        username: '123456789012345678901',
        email: 'xy@',
        password: '123456789012345678901',
        usernameErrorMessage: 'username is too long (maximum is 20 characters)',
        emailErrorMessage: 'email',
        passwordErrorMessage: 'password is too long (maximum is 20 characters)',
        usernameErrorIsDisplayed: true,
        emailErrorIsDisplayed: false,
        passwordErrorIsDispalyed: true
    }
]

testData.forEach(data => {
    it(`First test ${data.username}`, () => {
        cy.visit('/')
        cy.contains('Sign up').click()
        cy.get('[placeholder="Username"]').type(data.username)
        cy.get('[placeholder="Email"]').type(data.email)
        cy.get('[placeholder="Password"]').type(data.password)
        cy.contains('button', 'Sign up').click()
        if (data.usernameErrorIsDisplayed) {
            cy.get('.error-messages').should('contain.text', data.usernameErrorMessage)
        } else {
            cy.get('.error-messages').should('not.contain.text', data.usernameErrorMessage)
        }
        if (data.emailErrorIsDisplayed) {
            cy.get('.error-messages').should('contain.text', data.emailErrorMessage)
        } else {
            cy.get('.error-messages').should('not.contain.text', data.emailErrorMessage)
        }
        if (data.passwordErrorIsDispalyed) {
            cy.get('.error-messages').should('contain.text', data.passwordErrorMessage)
        } else {
            cy.get('.error-messages').should('not.contain.text', data.passwordErrorMessage)
        }
    })
})
