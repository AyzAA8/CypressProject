describe('Navigation Tests - SauceDemo', () => {

  beforeEach(() => {
    cy.visit('https://www.saucedemo.com')
    cy.get('#user-name').type('standard_user')
    cy.get('#password').type('secret_sauce')
    cy.get('#login-button').click()
  })

  // Navigation Test 1: Click menu link
  it('should open the About page from hamburger menu', () => {
    cy.get('#react-burger-menu-btn').click()
    cy.get('#about_sidebar_link').should('be.visible')
  })

  // Navigation Test 2: Visit 2 pages in sequence
  it('should visit inventory and cart pages with correct headings', () => {
    cy.url().should('include', '/inventory')
    cy.get('.title').should('have.text', 'Products')

    cy.get('.shopping_cart_link').click()
    cy.url().should('include', '/cart')
    cy.get('.title').should('have.text', 'Your Cart')
  })

})