describe('Form Test - SauceDemo', () => {

  beforeEach(() => {
    cy.visit('https://www.saucedemo.com')
    cy.get('#user-name').type('standard_user')
    cy.get('#password').type('secret_sauce')
    cy.get('#login-button').click()
  })

  // Form Test 1: Add to cart and go to checkout
  it('should fill out checkout form and submit', () => {
    cy.get('.btn_primary').first().click()
    cy.get('.shopping_cart_link').click()
    cy.get('#checkout').click()
    cy.get('#first-name').type('Ali')
    cy.get('#last-name').type('Khan')
    cy.get('#postal-code').type('54000')
    cy.get('#continue').click()
    cy.get('.summary_info').should('be.visible')
  })

})