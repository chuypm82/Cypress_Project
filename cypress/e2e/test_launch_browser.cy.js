describe('Sample test to launch the application under test', () => {
    it('Open Simplilearn', () => {
      cy.visit('https://www.simplilearn.com/')
    })
      it('Open google', () => {
      cy.visit('https://www.google.com/')
    })
     it('Open Swaglab', () => {
    cy.visit('https://www.saucedemo.com/')

    //Veriy title 
    cy.title().should('eq','Swag Labs')
    // verify the logo of page
    cy.get('div[class="login_logo"]').should('be.visible')
    // verify the text of the logo
    cy.get('div[class="login_logo"]').should('have.text', 'Swag Labs')

    //Verify the username field is visible
    cy.get('input[id="user-name"]').should('be.visible')

    //Verify the password field is visible
     cy.get('input[id="password"]').should('be.visible')

    //Verify the login button is visible
     cy.get('input[id="login-button"]').should('be.visible')

    //Verify the login button should have a given value
     cy.get('input[id="login-button"]').should('have.value', 'Login')


  })
})