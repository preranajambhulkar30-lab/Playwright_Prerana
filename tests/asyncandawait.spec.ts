import {test ,expect } from '@playwright/test'

test ("login into  application" ,async({page}) =>{
    await page.goto("https://practicetestautomation.com/practice-test-login/")
    await page.locator("#username").fill("student")
    await page.locator("#password").fill("Password123")
    await page.locator("#submit").click()
    await expect(page.locator("h1.post-title")).toHaveText("Logged In Successfully")
} )

/*Java script and Types script -are asnychronus in nature means they run paralley 
　they dont wait for one step to finsih and then continue 
//to control that nature in playwright we have 
async-await --you need to use both async and await in the code if you use any one it will not allow you and throw error 
asnyc -- writes on a function level 
await --write on every line of code 
basically await will run step by setp code , it will execute first line of code and then move to 2 line 


if you don't use async and await you script will run parallely so in the this above code where we want to login 
you need to first launch the url then give username and pass then submit it has dependecy on previous steps so to run this 
on a step by step manner we use await in every line of code and asnys at function level 
*/

//Promise -is an object which returns a response 
//promise -pending ,rejected ,successful