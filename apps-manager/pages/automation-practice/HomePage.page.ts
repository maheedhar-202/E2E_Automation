import {expect,Locator,Page} from "@playwright/test";
import BaseLocator from "../ecom-manager/local/commons/BaseLocator.page";
import ENV from "../../environments/env";

export default class HomePage extends BaseLocator{

    constructor(page:Page){
        super(page);
    }
}
