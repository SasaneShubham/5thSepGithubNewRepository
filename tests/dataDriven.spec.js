// tests/login/positiveLogin.spec.js  (data-driven idea)
import { test, expect } from "@playwright/test";
import { readJSON } from "../utils/dataReader.js";
import env from "../config/env.config.js";
import LoginPage from "../pages/LoginPage.js";
import InventoryPage from "../pages/InventoryPage.js";

const users = readJSON("inventory/users.json");

// One test PER valid user — generated from data
for (const [key, user] of Object.entries(users)) {
    if (user.expectedError) {
        continue;
    }
    test(`valid user "${key}" can log in`, async ({ page }) => {
        const loginPage = new LoginPage(page);
        const inventoryPage = new InventoryPage(page);

        await loginPage.open();
        await loginPage.login(user.username, user.password || env.password);
        await page.waitForURL(/inventory/);
        await expect(await inventoryPage.isLoaded()).toBeTruthy();
        console.log("done");
    });
}