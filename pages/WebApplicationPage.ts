import { Page, Locator, expect } from '@playwright/test';
import { CommonActions } from './CommonActions';

export class WebApplicationPage extends CommonActions {
    
    // Page Objects
    readonly WebAppBanner: Locator;
    readonly ToDoColumn: Locator;
    readonly InProgressColumn: Locator;
    readonly ReviewColumn: Locator;
    readonly DoneColumn: Locator;

    constructor (page : Page) {
        super(page);

        this.WebAppBanner = page.getByRole('heading', {name: 'Web Application' });
        this.ToDoColumn =  page.getByText('To Do', {exact: false});
        this.InProgressColumn = page.getByText('In Progress', {exact: false});
        this.ReviewColumn = page.getByText('Review', {exact: false});
        this.DoneColumn = page.getByText('Done', {exact: false});

    }

    // Method that verifys that a card is in a given column
    async verifyColumnHasCard(column: Locator, childText: string) {
        await expect(column.getByText(childText, {exact: false})).toBeVisible();
    }

    // Method that returns a card in a given column
    async getCardFromColumn(column: Locator, childText: string) {
        const card = column.getByText(childText, { exact: false });

        return card;
    }

    // Method that verifies that a tag is on a card
    async verifyTagOnCard(card: Locator, tagText: string) {
        await expect(card.getByText(tagText, {exact:true})).toBeVisible();
    }

}