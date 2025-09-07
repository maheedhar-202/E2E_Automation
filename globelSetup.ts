import { FullConfig } from "@playwright/test";
import dotenv from "dotenv";

/**
 * globalSetup function from Playwright tests
 * Loads environment variables from a .env file
 * @param {FullConfig} config - Playwright test configuration object
 * @returns {Promise<void>} - A promise that resolves when the setup is complete
 */
 async function globalSetup(): Promise<void> {
    //Construct the path to the .env file based on  the TARGET_OE and TARGET_ENV variables
    const envPath = `./apps-manager/environment/.env.${process.env.TARGET_OE || 'aut-pw'} - ${process.env.TARGET_ENV || 'prod'}`;
    // Load the environment variables to the specified .env file
    const result=dotenv.config({
         path: envPath, 
         override:true,
        });
        //check if the  error loadingin the .env file
        if(result.error){
            console.error("Error Loading .env file:", result.error);
        }else{
            console.log(`Environment variable Loaded from: ${envPath}`);
        }
       
}
 export default globalSetup;