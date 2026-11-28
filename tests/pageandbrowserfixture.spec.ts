//Test -this helps in writing a test case 
//expect -helps in writing assertion 


//inside every test file first line of code will be 

import{test, expect } from '@playwright/test'

//structure to write test 

/*test("login to home page ", function(){ //this is annonamous function a function without name 
//code 

}) 

//Fixture --Global object in plawright which perform certaion kind of pre and post condition automatically 
//you will write a fixture under the function and in a currly brases {}
/*test("login to home page ", function({page}){ 

}) */
//list pf fixture below
//1-page --it is an object of a page class in plawright ,which identifies single page (tab)on browser
//2-browser ---it is an object of a browser in plawright ,which identifies complete browser (with all pages/tab　on the browser)
//3-context --instance of a browser ,it creates an instance ,context help us interms of initiazling the browser
//4-request --request is a fixture for API testing 

//ex with a interview  q what happen if i exceute below code how will they perform 
test("login to home page ", async function({page}){ 
    //page will autolaunchthe browser and create a single page on the browser
await page.goto("https://practicetestautomation.com/practice-test-login/")
})

test("login to home page1  ", async ({browser})=>{ 
    //browser-browser will not auto launch the browser , to launch the browser and create page on the browser we need to follow below steps 

const context =await browser.newContext() //helping launch a browser
const page = await context.newPage()
//on the same browser you can create multiple page 
const page1 = await context.newPage()
const page2 = await context.newPage()
await page.goto ("https://practicetestautomation.com/practice-test-login/")
await page1.goto ("https://practicetestautomation.com/practice-test-login/")
await page2.goto ("https://practicetestautomation.com/practice-test-login/")

}) //browse is a fixture which by deafult not perfrom any action 


//note 1- page fixture by default will launch the browser and craete a new page on the browser 
// but browesr fixture will not autolaunched 

//note2 - by using page fixture you will only have access to a single page to the browser 
//but browesr fixture can have multiple page on the browesr 

//note23 -  page fixture will not be available inside beforeall hook 
//browesr fixture will be available inside beforeall hook  

//mostly we will use page fixture in automation , if there is scenario which need to perform in a single browser with diff pages open then we will use browser fixture]

