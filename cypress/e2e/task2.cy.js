describe('Task 2 - Assertions, Aliases & Custom Commands', () => {

  beforeEach(() => {
    cy.login('standard_user', 'secret_sauce')
  })

  // Assertion Practice: 3 different assertion types
  it('should assert visibility, text, and attribute', () => {
    cy.get('.title').should('be.visible')
    cy.get('.title').should('have.text', 'Products')
cy.get('.shopping_cart_link').should('have.class', 'shopping_cart_link')  })

  // Negative Assertion
  it('should assert error message does NOT exist after valid login', () => {
    cy.get('[data-test="error"]').should('not.exist')
  })

  // Alias Practice
  it('should use an alias to interact with the cart icon', () => {
    cy.get('.shopping_cart_link').as('cartIcon')
    cy.get('@cartIcon').should('be.visible')
    cy.get('@cartIcon').click()
    cy.url().should('include', '/cart')
  })

})