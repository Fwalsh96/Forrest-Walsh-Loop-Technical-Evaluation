import { Page, Locator } from '@playwright/test';
import { CommonActions } from './CommonActions';

export class LoginPage extends CommonActions{

    // Page Objects
    readonly usernameInput:  Locator;
    readonly passwordInput: Locator;
    readonly loginButton: Locator;

    constructor (page : Page) {
        super(page);

        this.usernameInput = page.getByLabel('Email');
        this.passwordInput = page.getByLabel('Password');
        this.loginButton = page.getByRole('button', {name: /log in|sign in/i});
    }

    // Method for inputting login info
    async login(username: string, password: string) {
        this.clearText(this.usernameInput)
        await this.usernameInput.fill(username);

        this.clearText(this.passwordInput)
        await this.passwordInput.fill(password);

        this.clearText(this.loginButton)
        await this.loginButton.click();
    }
}