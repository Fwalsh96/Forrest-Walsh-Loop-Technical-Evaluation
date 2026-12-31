import { Page, Locator } from '@playwright/test';
import { CommonActions } from './CommonActions';

export class LoginPage extends CommonActions{

    // Page Objects
    readonly usernameInput:  Locator;
    readonly passwordInput: Locator;
    readonly loginButton: Locator;

    constructor (page : Page) {
        super(page);

        this.usernameInput = page.getByLabel('Username');
        this.passwordInput = page.getByLabel('Password');
        this.loginButton = page.getByRole('button', {name: /log in|sign in/i});
    }

    // Method for inputting login info
    async login(username: string, password: string) {
        await this.usernameInput.fill(username);

        await this.passwordInput.fill(password);

        await this.loginButton.click();
    }
}