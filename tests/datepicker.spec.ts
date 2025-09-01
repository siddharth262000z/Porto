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

    datePicker_obj = new DatePicker(page)
    await page.goto(BASE_URL)
})

test(`date operations`, async () => {

    await test.step('start the operation', async () => {
        await datePicker_obj.clickDateTextArea()
        let year = "2025"
        let month = "October"
        while (true) {
            let currYear = await datePicker_obj.currYear.textContent()
            let currMonth = await datePicker_obj.currMonth.textContent()

            if (year === currYear && month === currMonth) {
                break;
            }
            await datePicker_obj.clickNext()  //move forward
        }

        let options = await page.$$('[data-handler="selectDay"]')
        for (let option of options) {
            let selectedValue = await option.textContent()
            if (selectedValue?.includes(testData.day)) {
                await option.click()
                console.log(selectedValue);
                break;
            }
        }
    })
})

test.afterAll(async () => {
    await page.close()
})