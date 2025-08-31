import{ test} from '@playwright/test';
import { LoginPage } from '.././pageobject/login.po';
import { ContactPage } from '../pageobject/contact.po';
const testData = require('../fixtures/loginFixture.json');
const contactTestData = require('../fixtures/contactFixtures.json');
const { authenticateUser,createEntity } = require('../helper.spec');

test.beforeEach(async({ page}) => {
    const login = new LoginPage(page);
    await page.goto('/');
    await login.login(testData.validUser.useName , testData.validUser.password);
    await login.verifyValidLogin();
})

test.describe('Contact testcases', () =>{
    test('Contact Add test', async ({ page, request}) => {
        const contact = new ContactPage(page);
        await contact.contactAdd(contactTestData.contact.firstName, contactTestData.contact.lastName);
        await contact.viewContact();
        await contact.validateContactCreated(contactTestData.contact.firstName, contactTestData.lastName)
        accessToken= await authenticateUser(testData.validUser.username,test)
        const id = await getEntity(accessToken,'/contacts','200',{request});
        await deleteEntity(accessToken,'/contacts/${id}',{request});
        await validateEntity(accessToken,'/contacts/${id}','404',{request});
    })
    test('Contact Edit test',async({page,request})=>{
        const Data ={
            "firstName":"prachi",
            "lastName":"karki",
            "dateOfBirth":"2004-06-03",
            "email":"prachikarki@gmail.com",
            "phone": "9861813200",
            "address":"bansbari",
            "city":"Kathmandu",
            "state":"State",
            "postal":"123",
            "country":"Nepal"
        };
        const contact=new ContactPage(page);
        accessToken=await authenticateUser(testData.validUser.username,testData.validUser.password,{request});
        await createEntity(Data,accessToken,'/contacts',{request});
        page.reload();
        await contact.viewContact();
        await contact.contactEdit(contactTestData.contactEdit.firstName);
        await contact.validateContactCreated(contactTestData.contactEdit.firstName,contactTestData.contact.lastName, contact)
    });
    test('Contact Delete test',async({page,request})=>{
        const Data ={
            "firstName":"prachi",
            "lastName":"karki",
            "dateOfBirth":"2004-06-03",
            "email":"prachikarki@gmail.com",
            "phone": "9861813200",
            "address":"bansbari",
            "city":"Kathmandu",
            "state":"State",
            "postal":"123",
            "country":"Nepal"
        };
        const contact = new ContactPage(page);
        accessToken = await authenticateUser(testData.validUser.username,testData.validUser.password,{request});
         await createEntity(Data,accessToken,'/contacts',{request});
        page.reload();
        await contact.viewContact();
        const id = await getEntity(accessToken,'/contacts','200',{request});
        await contact.contactDelete();
        await validateEntity(accessToken,'/contacts/${id}','484',{request});
    })
})
test.afterEach(async ({page}) =>{
    await page.close();
})
