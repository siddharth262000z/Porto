import { Page,Locator,test,expect } from "@playwright/test";

export class Practice{
  //Locators
   inputBox:Locator
   monthLabel:Locator
   yearLabel:Locator
   prevButton:Locator
   hoverButton:Locator
   mobileOption:Locator

    constructor(private page:Page){
      this.inputBox=this.page.locator(`[id="txtDate"]`)
      this.monthLabel=this.page.locator(`//div[contains(@class,"datepicker")]//select[contains(@class,"month")]//option[@value=0]`)
      this.yearLabel=this.page.locator(`//div[contains(@class,"datepicker")]//select[contains(@class,"year")]//option[text()='2025']`)
      this.prevButton=this.page.locator(`//a//span[text()='Prev']`)
      this.hoverButton=this.page.getByText('Point Me')
      this.mobileOption=this.page.locator(`//div//a[text()='Mobiles']`)
      
    }

    //select textbox area
    async clickOnInputBox(){
        await this.inputBox.click()
    }

    //click prev bttn
    async clickPrev(){
        await this.prevButton.click()
    }

    async clickMobile(){
        await this.mobileOption.click()
    }



}