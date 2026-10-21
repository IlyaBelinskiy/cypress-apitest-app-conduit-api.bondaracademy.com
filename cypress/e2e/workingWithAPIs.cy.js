/// <reference types="cypress" />
import { faker } from '@faker-js/faker';

it('First test', { tags: '@smoke' }, () => {
    // cy.intercept('GET', '**/tags', { fixture: 'tags.json' })
    cy.intercept({ method: 'GET', pathname: 'tags' }, { fixture: 'tags.json' }) // times: 1
    cy.intercept('GET', '**/articles*', { fixture: 'articles.json' })
    cy.uiLogin()
    // cy.wait(1000)
    // cy.intercept('GET', `${Cypress.env('apiUrl')}/tags', { fixture: 'tags.json'}) // Do all of your mocks before the actual test scenario
})

it('Modify API response',
    {
        retries: {
            runMode: 2
        },
        tags: ['@smoke', '@likes']
    },
    () => {
        cy.intercept('GET', '**/articles*', req => {
            req.continue(res => {
                res.body.articles[0].favoritesCount = 9999999
                res.send(res.body)
            })
        })
        cy.uiLogin()
        cy.get('app-favorite-button').first().should('contain.text', '9999999') // For testing retries should be false --> 99999999
    })

it('Waiting for APIs', () => {
    cy.intercept('GET', '**/articles*').as('articleApiCall')
    cy.uiLogin()
    cy.wait('@articleApiCall').then(apiArticleObject => {
        console.log(apiArticleObject)
        expect(apiArticleObject.response.body.articles[0].title).to.contain('Bondar Academy')
    })
    // cy.get('app-article-list').should('contain.text', 'Bondar Academy')
    cy.get('app-article-list').invoke('text').then(allArticleTexts => {
        expect(allArticleTexts).to.contain('Bondar Academy')
    })
})

it('UI delete article', () => {  // Example with using alias accessToken from loginToApplication() command from command.js
    const titleOfTheArticle = faker.person.fullName()
    cy.loginToApplication()

    cy.get('@accessToken').then(accessToken => {
        cy.request({
            url: `${Cypress.env('apiUrl')}/articles/`,
            method: 'POST',
            body: {
                "article": {
                    "title": titleOfTheArticle,
                    "description": faker.person.jobTitle(),
                    "body": faker.lorem.paragraph(10),
                    "tagList": []
                }
            },
            headers: { 'Authorization': 'Token ' + accessToken } // `Token ${accessToken}`
        }).then(response => {
            expect(response.status).to.equal(201)
            expect(response.body.article.title).to.equal(titleOfTheArticle)
        })
    })

    cy.contains(titleOfTheArticle).click()
    cy.intercept('GET', '**/articles*').as('articleApiCall')
    cy.contains('button', 'Delete Article').first().click()
    cy.wait('@articleApiCall')
    cy.get('app-article-list').should('not.contain.text', titleOfTheArticle)
})

it('API delete article', () => {
    cy.uiLogin()
    cy.contains('New Article').click()
    cy.get('[placeholder="Article Title"]').type('Test title Cypress')
    cy.get('[placeholder="What\'s this article about?"]').type('Some description')
    cy.get('[placeholder="Write your article (in markdown)"]').type('This is a body')
    cy.intercept('POST', '**/articles*').as('articleApiCreate')
    cy.contains('button', 'Publish Article').click()
    cy.wait('@articleApiCreate')
    cy.intercept('GET', '**/articles*').as('articleApiCall')
    cy.contains('Home').click()
    cy.wait('@articleApiCall')
    cy.get('app-article-list').should('contain.text', 'Test title Cypress')

    cy.request({
        url: `${Cypress.env('apiUrl')}/users/login`,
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
            url: `${Cypress.env('apiUrl')}/articles?limit=10&offset=0`,
            method: 'GET',
            headers: { 'Authorization': accessToken }
        }).then(response => {
            expect(response.status).to.equal(200)
            expect(response.body.articles[0].title).to.equal('Test title Cypress')
            const slugID = response.body.articles[0].slug

            cy.request({
                url: `${Cypress.env('apiUrl')}/articles/${slugID}`,
                method: 'DELETE',
                headers: { 'Authorization': accessToken }
            }).then(response => {
                expect(response.status).to.equal(204)
            })
        })

        cy.request({
            url: `${Cypress.env('apiUrl')}/articles?limit=10&offset=0`,
            method: 'GET',
            headers: { 'Authorization': accessToken }
        }).then(response => {
            expect(response.status).to.equal(200)
            expect(response.body.articles[0].title).to.not.equal('Test title Cypress')
        })
    })
})

it('API testing', () => {
    cy.request({
        url: `${Cypress.env('apiUrl')}/users/login`,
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
            url: `${Cypress.env('apiUrl')}/articles/`,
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
            url: `${Cypress.env('apiUrl')}/articles?limit=10&offset=0`,
            method: 'GET',
            headers: { 'Authorization': accessToken }
        }).then(response => {
            expect(response.status).to.equal(200)
            expect(response.body.articles[0].title).to.equal('Test title Cypress API Testing')
            const slugID = response.body.articles[0].slug

            cy.request({
                url: `${Cypress.env('apiUrl')}/articles/${slugID}`,
                method: 'DELETE',
                headers: { 'Authorization': accessToken }
            }).then(response => {
                expect(response.status).to.equal(204)
            })
        })

        cy.request({
            url: `${Cypress.env('apiUrl')}/articles?limit=10&offset=0`,
            method: 'GET',
            headers: { 'Authorization': accessToken }
        }).then(response => {
            expect(response.status).to.equal(200)
            expect(response.body.articles[0].title).to.not.equal('Test title Cypress API Testing')
        })
    })
})
