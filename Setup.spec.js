const {test,expect}=require('playwright/test');

test('Setup-Log Category Creation ',async({page})=>
{
try{
    // Step 1: Navigate to login page
    console.log('Step 1: Navigating to login page...');
    await page.goto('https://datnext-qa.algosium.com/login');
    await page.waitForLoadState('networkidle');
    

     // Step 2: Login with credentials
    console.log('Step 2: Logging in...');
    await page.fill('input[name="username"]', 'Veera');
    await page.fill('input[name="password"]', 'Rithu@11');
    await page.click('button:has-text("Login")');
    await page.waitForLoadState('networkidle');

    // Step 3: Click on Enquiry menu icon to expand 
    
    console.log('Step 4: Expanding Enquiry menu...');
    await page.locator('img[src="/icons/Logo.svg"]').hover();
    await page.waitForTimeout(3000);
    console.log('Expanding Enquiry menu ')


    // Step 4: Click on Enquiry menu item to see submenu

        console.log('Step 5: Opening Enquiry submenu...');
    await page.locator('div').filter({ hasText: /^Enquiry$/ }).first().click();
    console.log('Enquiry menu clicked successfully');
    await page.waitForTimeout(1000);
 
   
    // Step 5: Click on Setup menu
    await page.locator('div').filter({ hasText: /^Setup$/ }).first().click();
    
    // Step 6: Click on Log Category link
    await page.getByRole('link', { name: 'Log Category' }).click();
    
    // Step 7: Wait for Log Category page to load
    await page.waitForURL('**/enquiry/setup/logCategory');
    
    // Step 8: Click Add button to open the dialog
    await page.getByRole('button', { name: 'logo' }).nth(1).click();
    
    // Step 9: Fill in Code field

    const code="CIS04";    
    await page.locator('#code').fill(code);
    console.log('Entered code is  :',code);

    // Step 10: Fill in Category Name field

    const Categoryname="Cathodic Appln";
    await page.locator('#name').fill(Categoryname);
    console.log('Entered Category name is:',Categoryname);
    
    // Step 11: Fill in Scope field
    const scope="Review of design drawings, technical specifications tested";
    await page.getByRole('textbox').nth(2).fill(scope);
    console.log('Entered scope is:',scope);
    
    // Step 12: Click Add button in Scope section to add the scope
    await page.getByRole('button', { name: 'Add' }).click();
    
    // Step 13: Click Save button in dialog header to submit the form
    await page.locator('h2').getByRole('button').click();
    
    // Step 14: Wait for success message
    await page.waitForSelector('text=New Log Category Created Successfully!');
    
    console.log('Log Category created successfully!');
    
    // Optional: Take a screenshot of the result
    await page.screenshot({ path: 'log-category-created.png', fullPage: true });
    
  } catch (error) {
    console.error('Error occurred:', error.message);
    // Take a screenshot on error
    await page.screenshot({ path: 'C:/Users/veeramani/Desktop/playwright-mcp/screenshots/Setup-screenshot.png' });
    console.log('Screenshot saved as error-screenshot.png');
  } 
});

test.only('Setup-Log category list',async({page})=>
{
try{
    // Step 1: Navigate to login page
    console.log('Step 1: Navigating to login page...');
    await page.goto('https://datnext-qa.algosium.com/login');
    await page.waitForLoadState('networkidle');
    

     // Step 2: Login with credentials
    console.log('Step 2: Logging in...');
    await page.fill('input[name="username"]', 'Veera');
    await page.fill('input[name="password"]', 'Rithu@11');
    await page.click('button:has-text("Login")');
    await page.waitForLoadState('networkidle');

    // Step 3: Click on Enquiry menu icon to expand
    
    console.log('Step 4: Expanding Enquiry menu...');
    await page.locator('img[src="/icons/Logo.svg"]').hover();
    await page.waitForTimeout(3000);
    console.log('Expanding Enquiry menu ')


    // Step 4: Click on Enquiry menu item to see submenu

        console.log('Step 5: Opening Enquiry submenu...');
    await page.locator('div').filter({ hasText: /^Enquiry$/ }).first().click();
    console.log('Enquiry menu clicked successfully');
    await page.waitForTimeout(1000);
 
   
    // Step 5: Click on Setup menu
    await page.locator('div').filter({ hasText: /^Setup$/ }).first().click();
    
    // Step 6: Click on Log Category link
    await page.getByRole('link', { name: 'Log Category' }).click();
    
    // Step 7: Wait for Log Category page to load
    await page.waitForURL('**/enquiry/setup/logCategory');
    
    
    // Get all rows
    await page.waitForSelector('table tbody tr', { state: 'visible' });
    const rows = await page.locator('table tbody tr').all();
    console.log('Total Entries:', rows.length);
    console.log('\n');
    
    // Print each row
    for (let i = 0; i < rows.length; i++) {
      const cells = await rows[i].locator('td').allInnerTexts();
      
      console.log(`Entry ${i + 1}:`);
      console.log(`  S.No:       ${cells[0]}`);
      console.log(`  Code:       ${cells[1]}`);
      console.log(`  Name:       ${cells[2]}`);
      console.log(`  Created At: ${cells[3]}`);
      console.log('');
    }
    
  } catch (error) {
    console.error('Error occurred:', error.message);
    // Take a screenshot on error
    await page.screenshot({ path: 'C:/Users/veeramani/Desktop/playwright-mcp/screenshots/Setup-screenshot.png' });
    console.log('Screenshot saved as error-screenshot.png');
  } 
});

