import { Page, Locator, expect } from '@playwright/test';
import { CommonActions } from './CommonActions';

export class WebApplicationPage extends CommonActions {
    
    // Page Objects
    readonly WebAppBanner: Locator;
    // readonly ToDoColumn: Locator;
    // readonly InProgressColumn: Locator;
    // readonly ReviewColumn: Locator;
    // readonly DoneColumn: Locator;

    constructor (page : Page) {
        super(page);

        this.WebAppBanner = page.getByRole('heading', {name: 'Web Application' });
        // this.ToDoColumn =  page
        //     .getByRole('heading', {name: ' To Do'})
        //     .locator('..');

        // this.InProgressColumn = page
        //     .getByRole('heading', { name: 'In Progress' })
        //     .locator('..');
        
        // this.ReviewColumn = page
        //     .getByRole('heading', { name: 'Review' })
        //     .locator('..');

        // this.DoneColumn = page
        //     .getByRole('heading', { name: 'Done' })
        //     .locator('..');

    }

    // Method that grabs a column based off the column name
    getColumn(columnName: string): Locator {
        return this.page
            .getByRole('heading', { name: new RegExp(`^${columnName}`) })
            .locator('..');
    }

    // Method that returns a card in a given column
    async verifyAndGetCardFromColumn(column: Locator, childText: string): Promise<Locator> {
        const card = column
            .filter({has: this.page.getByRole('heading', {name: childText, exact:true})});

        await expect(card).toBeVisible();

        return card;
    }

    // Method that verifies that a tag is on a card
    async verifyTagOnCard(card: Locator, tagText: string) {
        await expect(card.getByText(tagText, {exact:true})).toBeVisible();
    }

    // Method that Verifies all tags on a card
    async verifyTagsOnCard(card: Locator, tags: string[]) {
        for(const tag of tags) {
            await this.verifyTagOnCard(card, tag);
        }
    }

}