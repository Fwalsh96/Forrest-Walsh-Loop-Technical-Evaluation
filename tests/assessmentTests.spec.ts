import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { WebApplicationPage } from '../pages/WebApplicationPage';
import { CommonActions } from '../pages/CommonActions';
import webAppTestData from '../test-data/webAppTestData.json';

const testCases = webAppTestData as AppTestData[];
let commonActions: CommonActions;

test.beforeEach(async ({ page }) => {
    commonActions = new CommonActions(page);
});

testCases.forEach((testCase) => {

    test(testCase.testName, async ({page}) => {
        // Open the webpage
        commonActions.openApp(page);

        // Define Pages
        const loginPage = new LoginPage(page);
        const webAppPage = new WebApplicationPage(page);

        // Login to the Demo App
        await loginPage.login("admin", "password123");

        // Get the desired column
        const column = webAppPage.getColumn(testCase.column);

        // Verify the card is in the column
        const card = await webAppPage.verifyAndGetCardFromColumn(
            column,
            testCase.cardName
        );

        // Verify all expected tags
        await webAppPage.verifyTagsOnCard(card, testCase.tags);
    })
})

// test('Test Case 1', async ({ page }) => {
//     console.log('Starting Test')
//     // Open the webpage
//     commonActions.openApp(page);

//     // Define Pages
//     const loginPage = new LoginPage(page);
//     const webAppPage = new WebApplicationPage(page);

//     // Login to the Demo App
//     console.log('Attempting login');
//     await loginPage.login("admin", "password123");
    
//     // Verify "Implement user authentication" is in the "To Do" column
//     const card = await webAppPage.verifyAndGetCardFromColumn(webAppPage.ToDoColumn, "Implement user authentication");

//     // Confirm tags: "Feature", "High Priority"
//     await webAppPage.verifyTagOnCard(card, "Feature");
// });
