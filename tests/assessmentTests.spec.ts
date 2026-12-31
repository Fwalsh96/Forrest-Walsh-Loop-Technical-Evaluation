import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { WebApplicationPage } from '../pages/WebApplicationPage';
import { CommonActions } from '../pages/CommonActions';

let commonActions: CommonActions;

test.beforeEach(async ({ page }) => {
    commonActions = new CommonActions(page);
});

test('Test Case 1', async ({ page }) => {
    console.log('Starting Test')
    // Open the webpage
    commonActions.openApp(page);

    // Define Pages
    const loginPage = new LoginPage(page);
    const webAppPage = new WebApplicationPage(page);

    // Login to the Demo App
    console.log('Attempting login');
    await loginPage.login("admin", "password123");
    
    // Verify "Implement user authentication" is in the "To Do" column
    const card = await webAppPage.verifyAndGetCardFromColumn(webAppPage.ToDoColumn, "Implement user authentication");

    // Confirm tags: "Feature", "High Priority"
    await webAppPage.verifyTagOnCard(card, "Feature");
});

// test('Test Case 2', async ({ page }) => {
//     // Define Pages
//     const loginPage = new LoginPage(page);
//     const webAppPage = new WebApplicationPage(page);

//     // Login to the Demo App
//     // Navigate to the Web Application
//     // Verify "Fix navigation bug" is in the "To Do" column
//     // Confirm the Bug tag
// });

// test('Test Case 3', async ({ page }) => {
//     // Define Pages
//     const loginPage = new LoginPage(page);
//     const webAppPage = new WebApplicationPage(page);

//     // Login to the Demo App
//     // Navigate to the Web Application
//     // Verify "Design System Updates" is in the "In Progress" column
//     // Confirm Tag Design
// });

// test('Test Case 4', async ({ page }) => {
//     // Define Pages
//     const loginPage = new LoginPage(page);
//     const webAppPage = new WebApplicationPage(page);

//     // Login to the Demo App
//     // Navigate to the Web Application
//     // Verify "Push Notification System" is in the "To Do" column
//     // Confrim the feature tag
// });

// test('Test Case 5', async ({ page }) => {
//     // Define Pages
//     const loginPage = new LoginPage(page);
//     const webAppPage = new WebApplicationPage(page);

//     // Login to the Demo App
//     // Navigate to the Web Application
//     // Verify "Offline mode" is in the "In Progress" column
//     // Confrim the tags Feature and High Priority
// });

// test('Test Case 6', async ({ page }) => {
//     // Define Pages
//     const loginPage = new LoginPage(page);
//     const webAppPage = new WebApplicationPage(page);

//     // Login to the Demo App
//     // Navigate to the Web Application
//     // Verify "App icon design" is in the "Done" column
//     // Confirm tag design
// });
