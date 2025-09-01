import { test, expect, Locator, Page, BrowserContext } from "@playwright/test"
import { DatePicker } from "../Pages/datePicker"
import { testData } from "../TestData/testdata"
import { log } from "console"

const BASE_URL = process.env.BASE_URL!
let page: Page
let context: BrowserContext
let datePicker_obj: DatePicker

test.beforeAll(async ({ browser }) => {
    context = await browser.newContext()
    page = await context.newPage()
    //Initialize objects
    datePicker_obj = new DatePicker(page)
    await page.goto(BASE_URL) //Navigate to URL
})

test(`date operations`, async () => {

  await test.step(`broken links`,async()=>{
      let links= await page.$$eval('a',elems=>
        elems.map(a=>a.href).filter(href=>href && !href.startsWith('javascript:'))
      )
      let bL=0,aL=0;
      for(let link of links){
        let res= await page.request.get(link,{failOnStatusCode:false})
         res.status() >= 400 ? bL++ : aL++
      }
      console.log(`total links:${links.length} \nactive links:${aL} \n broken links:${bL}`);
      await page.screenshot({path:'./ss/'+'apple.png',fullPage:true})
      
  })

  await test.step('Navigate to new link in same Page ',async()=>{
     const [newPAge]= await Promise.all([
       page.context().waitForEvent('page'),
       page.locator('').click()
     ])
     await newPAge.waitForLoadState()
     await newPAge.goto('')
     await newPAge.close()
  })
   
})

test.afterAll(async () => {
    await page.close()
})