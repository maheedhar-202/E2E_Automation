import {test as fixture} from '@playwright/test'
import HomePage from '../../pages/automation-practice/HomePage.page'

type ecom_Fixture={
    homePage: HomePage
}

export const test =fixture.extend<ecom_Fixture>({
    homePage:async({page},use)=>{
        await use(new HomePage(page))
    }
});