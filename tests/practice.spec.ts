import {test,expect,Locator,Page, BrowserContext} from "@playwright/test"
import { Practice } from "../Pages/practice"
import { testData } from "../TestData/testdata"
import { log } from "console"
const BASE_URL=process.env.BASE_URL!
let page:Page
let context:BrowserContext
let practice_obj:Practice

test.beforeAll(async({browser})=>{
     context=await browser.newContext()
     page=await context.newPage()
     practice_obj=new Practice(page)
     await page.goto(BASE_URL) //Navigate to url
})

test.only(`new type of date picker`,async()=>{

     await test.step.skip('start the steps',async()=>{
       // await page.pause()
        await practice_obj.clickOnInputBox()
        let month = 'Jan'
        let year = '2025'

        while(true){
            let currYear=await practice_obj.yearLabel.textContent()
            let currMonth=await practice_obj.monthLabel.textContent()

            if(year===currYear && month===currMonth){
                console.log(currMonth);
                
                 break;
            }
          await practice_obj.clickPrev()
        }
        //select desired date
         let options= await page.$$(`[class="ui-state-default"]`)
         for(let option of options){
             let selectedDate= await option.textContent()
             if(selectedDate?.includes(testData.day)){
                await option.click()
                console.log(selectedDate)
                break;
                
             }
         }
         await page.screenshot({path:'./ss/'+'practice.png'})
     })
     await test.step('hover',async()=>{
        //await page.pause()
         await practice_obj.hoverButton.hover()
         let a= await practice_obj.mobileOption.textContent()
         await practice_obj.clickMobile()
         console.log(a);
         
         await page.waitForTimeout(2000)
         
     })
      
     
})

test.afterAll(async()=>{
    await page.close()
})