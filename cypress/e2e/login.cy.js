describe('Login Tests - SauceDemo', () => {

  // Login Test 1: Valid credentials
  it('should log in with valid credentials', () => {
    cy.visit('https://www.saucedemo.com')
    cy.get('#user-name').type('standard_user')
    cy.get('#password').type('secret_sauce')
    cy.get('#login-button').click()
    cy.url().should('include', '/inventory')
    cy.get('.title').should('be.visible')
  })

  // Login Test 2: Wrong password
  it('should show error for incorrect password', () => {
    cy.visit('https://www.saucedemo.com')
    cy.get('#user-name').type('standard_user')
    cy.get('#password').type('wrongpassword')
    cy.get('#login-button').click()
    cy.get('[data-test="error"]').should('be.visible')
  })

  // Login Test 3: Empty fields
  it('should show validation message when fields are empty', () => {
    cy.visit('https://www.saucedemo.com')
    cy.get('#login-button').click()
    cy.get('[data-test="error"]').should('contain', 'Username is required')
  })

})