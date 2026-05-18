# Cypress E2E Testing Project

## How to Run Tests

1. Install dependencies:  `npm install`
2. Open Cypress GUI:      `npx cypress open`
3. Run headless:          `npx cypress run`

## Task 1
Tests login, navigation, and form submission on saucedemo.com.

## Task 2
Demonstrates assertions (visible, text, attr), negative assertions,
aliases, custom commands, and beforeEach hooks.

## Difficulty Encountered
I found aliases confusing at first because I wasn't sure when to use
`cy.get('@alias')` versus `cy.get('.selector')`. After reading the
Cypress docs and experimenting, I realized aliases are most useful when
you need to reference the same element multiple times without repeating
the selector. This made my tests cleaner and easier to maintain.