// Create a test to validate the dropdown functionality
describe('Dropdown Select Test', () => {
    it('Should select an option from the dropdown', () => {

        //1. Visit the URL
        cy.visit('https://demo.guru99.com/test/newtours/register.php')

        //2. Select the dropdown value
        cy.get('select[name="country"]').select('INDIA')
        cy.get('select[name="country"] > option').should('have.length',264)

        //5. Click on login button
        //cy.get('input[name="btnlogin"]').click()


    })
})
