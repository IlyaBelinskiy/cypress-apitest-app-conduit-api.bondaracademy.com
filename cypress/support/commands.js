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

Cypress.Commands.add('loginToApplication', () => {
    cy.request({
        url: Cypress.env('apiUrl') + '/users/login',
        method: 'POST',
        body: {
            "user": {
                "email": Cypress.env('email'),
                "password": Cypress.env('password')
            }
        }
    }).then(response => {
        expect(response.status).to.equal(200)
        const accessToken = response.body.user.token
        cy.wrap(accessToken).as('accessToken')
        cy.visit('/', {
            onBeforeLoad(win) {
                win.localStorage.setItem('jwtToken', accessToken)
            }
        })
    })

    // cy.visit('/')
    // cy.contains('Sign in').click()
    // cy.get('[placeholder="Email"]').type('punk@xyz.com')
    // cy.get('[placeholder="Password"]').type('punk1987')
    // cy.contains('button', 'Sign in').click()
})

Cypress.Commands.add('uiLogin', () => {
    cy.session('user', () => {
        cy.visit('/')
        cy.contains('Sign in').click()
        cy.get('[placeholder="Email"]').type(Cypress.env('email'))
        cy.get('[placeholder="Password"]').type(Cypress.env('password'))
        cy.contains('button', 'Sign in').click()
        cy.location('pathname').should('eq', '/')
    }, {
        cacheAcrossSpecs: true
    })
    cy.visit('/')
})

// Caching session when logging in via page visit
// cy.session(name, () => {
//   cy.visit('/login')
//   cy.get('[data-test=name]').type(name)
//   cy.get('[data-test=password]').type('s3cr3t')
//   cy.get('form').contains('Log In').click()
//   cy.url().should('contain', '/login-successful')
// })

// // Caching session when logging in via API
// cy.session(username, () => {
//   cy.request({
//     method: 'POST',
//     url: '/login',
//     body: { username, password },
//   }).then(({ body }) => {
//     window.localStorage.setItem('authToken', body.token)
//   })
// })

// Cypress.Commands.add('login', (username, password) => {
//   cy.session(
//     [username, password],
//     () => {
//       cy.visit('/login')
//       cy.get('[data-test=name]').type(username)
//       cy.get('[data-test=password]').type(password)
//       cy.get('form').contains('Log In').click()
//       cy.url().should('contain', '/login-successful')
//     },
//     {
//       validate() {
//         cy.request('/whoami').its('status').should('eq', 200)
//       },
//     }
//   )
// })