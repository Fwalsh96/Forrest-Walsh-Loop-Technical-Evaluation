import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { WebApplicationPage } from '../pages/WebApplicationPage';
import { CommonActions } from '../pages/CommonActions';
import webAppTestData from '../test-data/webAppTestData.json';
import { AppTestData } from '../interface/AppTestData';

const testCases = webAppTestData as AppTestData[];
let commonActions: CommonActions;

test.beforeEach(async ({ page }) => {
    commonActions = new CommonActions(page);

    // Open the webpage
    await commonActions.openApp(page);
    
});

testCases.forEach((testCase) => {

    test(testCase.testName, async ({page}) => {

        // Define Pages
        const loginPage = new LoginPage(page);
        const webAppPage = new WebApplicationPage(page);

        // Login to the Demo App
        await loginPage.login("admin", "password123");

        // Navigate to the correct application
        await webAppPage.navigateToApplication(testCase.application);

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