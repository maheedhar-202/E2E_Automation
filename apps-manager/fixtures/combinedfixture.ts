import { mergeTests } from "@playwright/test";
import{test as homePage} from '../fixtures/apps-fixture/ecom-fixture'

export const test = mergeTests(homePage);