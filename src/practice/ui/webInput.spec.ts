import {test, expect} from '@playwright/test';
import { InputPractice } from '../../pages/inputPractice';

test('Practicing User Input in this Page', async({page}) => {
    const webInput = new InputPractice(page);
        await webInput.navigate();
        await webInput.goToWebInput();
})