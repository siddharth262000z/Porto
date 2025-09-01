import {test,expect,Page,Locator, BrowserContext} from "@playwright/test"
import { log } from "console"

const BASE_URL=process.env.BASE_URL!
let page:Page
let context:BrowserContext

test.beforeAll(async({browser})=>{
   context=await browser.newContext()
   page=await context.newPage()
   await page.goto(BASE_URL)
})

test(`link calculation`,async()=>{

     await test.step(`navigate the procedure`,async()=>{
        const links= await page.$$eval('a',elems=>
            elems.map(a=>a.href).filter(href=>href && !href.startsWith('javascript:'))
        )
        let bl=0,al=0;
        for(let link of links){
            let res= await page.request.get(link,{failOnStatusCode:false})
            res.status() >=400? bl++:al++
        }
        console.log(`active:${al} \n broken:${bl} \n total:${links.length}`);
        
     })
})

test.afterAll(async()=>{
    await page.close()
})