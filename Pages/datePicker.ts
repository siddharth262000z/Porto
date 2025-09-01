import {test,expect,Page,Locator} from "@playwright/test"

export class DatePicker{
  //Locators
   public textDateArea:Locator 
   public currYear:Locator
   public currMonth:Locator
   public nextArrowKey:Locator

  constructor(private page:Page){
      this.textDateArea=this.page.locator(`[id="datepicker"]`)
      this.currYear=this.page.locator(`[class="ui-datepicker-year"]`)
      this.currMonth=this.page.locator(`.ui-datepicker-month`)
      this.nextArrowKey=this.page.locator(`//a[@title="Next"]//span[contains(text(),'Next')]`)
  }

  //click on date text area
  async clickDateTextArea(){
    await this.textDateArea.click()
  }
  //click on next arrow
  async clickNext(){
    await this.nextArrowKey.click()
  }

}