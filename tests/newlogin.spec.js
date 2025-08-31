import { test } from '@playwright/test';
import { LoginPage } from '../pageobject/login.po';
const testData=require('../fixtures/loginFixture.json')


test.beforeEach(async({page})=>{
    await page.goto('/');
})
test.describe('Valid login tests',()=>{
    test('Login using valid username and password', async({page})=>{
        const login=new LoginPage(page);
        await login.login(testData.validUser.username,testData.validUser.password);
        await login.verifyValidLogin();
    });
})

test.describe('Invalid login tests',()=>{
    test('Login using invalid username and invalid password', async({page})=>{
        const login=new LoginPage(page);
        await login.login(testData.invalidUser.userName, testData.invalidUser.password);
        await login.verifyInvalidLogin();
    });


    test('Login using valid username or invalid password', async ({ page }) => {
    const login = new LoginPage(page);
    await login.login('qwerty', 'qwerty');
    await login.verifyInvalidLogin();
    });

    test('Login using invalid username or valid password', async ({ page }) => {
    const login = new LoginPage(page);
    await login.login('jschkdc', 'qwerty');
    await login.verifyInvalidLogin();
    });

    test('Login using invalid username or  invalid password', async ({ page }) => {
    const login = new LoginPage(page);
    await login.login("prachiii", "1234");
    await login.verifyInvalidLogin();
    });

    test('Login using no username or  no password', async ({ page }) => {
    const login = new LoginPage(page);
    await login.login('', '');
    await login.verifyInvalidLogin();
    });
})
  
