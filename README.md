# Forrest-Walsh-Loop-Technical-Evaluation

## Project Overview
This project is an automated end-to-end testing suite developed using Playwright and TypeScript as part of a technical evaluation.
The objective is to verify that tasks within a demo project management application are assigned to the correct columns and have the expected tags.

The application consists of a login page and two project boards:
* Web Application
* Mobile Application
The test suite uses the Page Object Model (POM) and data-driven testing techniques to promote code reusability, maintainability, and scalability.

## Technologies Used
* Playwright – End-to-end browser automation and testing.
* TypeScript – Strongly typed test code.
* Node.js / npm – Project dependencies and package management.
* JSON – External test data used to drive test scenarios.

## Data-Driven Testing
Test scenarios are stored externally in test-data/webAppTestData.json.
Each JSON object represents an individual test scenario and contains the following properties:
* testName – Name of the test.
* application – Application board to navigate to.
* column – Expected Kanban column.
* cardName – Name of the card to locate.
* tags – Array of expected tags associated with the card.
The test suite imports the JSON data and iterates through each scenario using forEach() to dynamically generate individual Playwright tests.
This approach reduces duplicated test code and makes it easier to introduce additional scenarios without modifying the underlying test logic.

## Installation and Setup
### Prerequisites
* Node.js and npm installed.
* Git installed.
* A supported browser for Playwright testing.

1. Clone the repository
   * git clone https://github.com/Fwalsh96/Forrest-Walsh-Loop-Technical-Evaluation.git
3. Navigate into the project
4. Install dependencies
   * npm install
5. Install Playwright browsers
   * npx playwright install

## Run tests with the command: 
### With Browser Windows
* npx playwright test assessmentTests.spec.ts --headed
  
### Without Browser Windows
* npx playwright test assessmentTests.spec.ts 
