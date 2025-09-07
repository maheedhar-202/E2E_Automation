import { Page,Locator } from "@playwright/test";

export default class BaseLocator {
    readonly page:Page;
    constructor(page:Page){
        this.page=page;
    }
    /**
     * To get a button by aria name
     * @param buttonName button name to be passed
     * @returns button locator to be returned
     */
    public getButtonByName(buttonName:string):Locator{
        return this.page.getByRole('button',{name:new RegExp(buttonName,'i'),});
    }
}