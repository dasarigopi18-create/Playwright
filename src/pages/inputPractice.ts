import {type Locator, type Page} from '@playwright/test';

export class InputPractice{
    private readonly page: Page;
    private readonly webCard : Locator;
    private readonly cardFooter : Locator;
    private readonly tryIt : Locator;


    constructor(page: Page) {
        this.page = page;
        this.webCard = page.locator('.card').filter({hasText: 'Web inputs'});
        this.cardFooter = this.webCard.locator('.card-footer');
        this.tryIt = this.cardFooter.getByRole('link', {name: 'Try it out'});


    }

    async navigate() {
        await this.page.goto('/');
    }
    async goToWebInput() {
        await this.tryIt.click();
    }

}