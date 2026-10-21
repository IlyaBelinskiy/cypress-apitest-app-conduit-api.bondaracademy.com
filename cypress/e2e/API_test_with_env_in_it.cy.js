/// <reference types="cypress" />

it('API testing',
    {
        env: {
            apiUrl2: 'https://conduit-api.bondaracademy.com/api',
        },
    },
    () => {
        cy.request({
            url: `${Cypress.env('apiUrl2')}/users/login`,
            method: 'POST',
            body: {
                "user": {
                    "email": "punk@xyz.com",
                    "password": "punk1987"
                }
            }
        }).then(response => {
            expect(response.status).to.equal(200)
            const accessToken = `Token ${response.body.user.token}` // 'Token '+response.body.user.token

            cy.request({
                url: `${Cypress.env('apiUrl2')}/articles/`,
                method: 'POST',
                body: {
                    "article": {
                        "title": "Test title Cypress API Testing",
                        "description": "Some description",
                        "body": "This is a body",
                        "tagList": []
                    }
                },
                headers: { 'Authorization': accessToken }
            }).then(response => {
                expect(response.status).to.equal(201)
                expect(response.body.article.title).to.equal('Test title Cypress API Testing')
            })

            cy.request({
                url: `${Cypress.env('apiUrl2')}/articles?limit=10&offset=0`,
                method: 'GET',
                headers: { 'Authorization': accessToken }
            }).then(response => {
                expect(response.status).to.equal(200)
                expect(response.body.articles[0].title).to.equal('Test title Cypress API Testing')
                const slugID = response.body.articles[0].slug

                cy.request({
                    url: `${Cypress.env('apiUrl2')}/articles/${slugID}`,
                    method: 'DELETE',
                    headers: { 'Authorization': accessToken }
                }).then(response => {
                    expect(response.status).to.equal(204)
                })
            })

            cy.request({
                url: `${Cypress.env('apiUrl2')}/articles?limit=10&offset=0`,
                method: 'GET',
                headers: { 'Authorization': accessToken }
            }).then(response => {
                expect(response.status).to.equal(200)
                expect(response.body.articles[0].title).to.not.equal('Test title Cypress API Testing')
            })
        })
    })