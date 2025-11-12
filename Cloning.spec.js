const {test,expect}=require('@playwright/test')
  test("Cloning",async({page})=>
  {
  try {
    // Step 1: Navigate to the login page
    console.log('Step 1: Navigating to login page...');
    await page.goto('https://datnext-qa.algosium.com/login');
    await page.waitForLoadState('networkidle');
    
    // Step 2: Enter username and password
    console.log('Step 2: Entering login credentials...');
    await page.getByRole('textbox', { name: 'Enter your username' }).fill('Veera');
    await page.getByRole('textbox', { name: 'Your password' }).fill('Rithu@11');
    
    // Step 3: Click login button
    console.log('Step 3: Clicking login button...');
    await page.getByRole('button', { name: 'Login' }).click();
    await page.waitForLoadState('networkidle');
    
    // Wait for dashboard to load
    await page.waitForURL('**/dashboard');
    console.log('Login successful!');
    
        
    // Note: The page redirected to dashboard - user is already logged in
    await page.waitForLoadState('networkidle');
    console.log('Already logged in, on dashboard page');

     // Step 4: Click on Enquiry menu icon to expand
    
    console.log('Step 4: Expanding Enquiry menu...');
    await page.locator('img[src="/icons/Logo.svg"]').hover();
    await page.waitForTimeout(3000);

    // Step 5: Click on Enquiry menu item to see submenu
    console.log('Step 5: Opening Enquiry submenu...');
    await page.locator('div').filter({ hasText: /^Enquiry$/ }).first().click();
    await page.waitForTimeout(1000);

    
    // Step:6  Click on Internal Enquiry
    console.log('Step 6: Clicking on Internal Enquiry...');
    await page.getByRole('link', { name: 'Internal Enquiry' }).click();
    await page.waitForLoadState('networkidle');
    console.log('Internal Enquiry page loaded');


     // Step 7 : Click on Enquity list Tab 
       console.log('Step 7: Click Enquiry List');
    await page.getByText('Enquiry List').click();
    await page.waitForTimeout(3000);
    console.log('Enquiry list  tab loaded');
    
    
    //Step 8: Click on first entry dynamically from pending tab 

    console.log('Step 8: Click first pending enquiry dynamically');
    // Wait for the table to load
    await page.waitForSelector('table');
    
    // Get the first data row in the pending list (skip the header row)
    const firstRow = await page.locator('table tbody tr').first();
    
    // Get the enquiry log number from the first cell for logging
    const enquiryLogNo = await firstRow.locator('td').first().textContent();
    console.log(`Clicking first pending enquiry: ${enquiryLogNo}`);

    
    // Click the first row
    await firstRow.click();
    await page.waitForURL('**/enquiry/view/**');
    await page.waitForTimeout(3000);
    console.log('Opened first pending enquiry');       

    
    // Step 9: Click the Clone Option button
    console.log('Step 9: Clicking Clone  button...');
    await page.getByRole('button', { name: 'Clone' }).click();
    await page.waitForTimeout(500);
    
    // Step 10: Wait for confirmation dialog and click Yes
    console.log('Step 10: Confirming Clone...');
    await page.getByRole('button', { name: 'Yes' }).click();
    await page.waitForTimeout(1000);

    

     // Step 11: Search and select Scope as ""
    console.log('Step 11: Selecting Scope - "Adjusting TR output (for ICCP systems)');
    await page.getByRole('textbox', { name: 'Search Scope' }).fill('Adjusting TR output (for ICCP systems)');
    await page.getByRole('button', { name: 'Search' }).nth(1).click();
    await page.waitForTimeout(2000);
    console.log('Scope selected: "Instant-off" potential measurement');

     // Step 12 : Select the received date 
       console.log('Step 12: Select the received Date  - "24-oct-2025"');
       const receivedDateContainer = page.locator('label:text("Received Date")').locator('..'); 
       await receivedDateContainer.locator('input.sc-hvigdm.jWisRg').click();
       await page.click('.react-datepicker__day--024');
       console.log('Select the received Date  - "24-oct-2025"');

      //Step 13 : Select Last date 
       console.log('Step 13: Select the Last date - "30-Oct-2025"...');
       const LastdateContainer = page.locator('label:text("Last Date")').locator('..');
      // Click the input to open the datepicker
       await LastdateContainer.locator('input.sc-hvigdm.jWisRg').click();

      // Wait for the correct date element to appear and click it
       const lastDate = page.locator('[aria-label="Choose Thursday, October 30th, 2025"]');
       await lastDate.waitFor({ state: 'visible', timeout: 5000 });
       await lastDate.click();
       console.log('Selected the Last date - "30-Oct-2025"');


       // // Click Save changes 

       console.log('Step 14: Clicking Save Changes...');
       await page.getByRole('button', { name: 'Save' }).click();
       await page.waitForTimeout(5000);
       console.log('save clicked successfully')
    
    // Step 10: Verify success message
      await expect(page.getByRole('heading', { name: 'Enquiry Cloned' })).toBeVisible();
      const successMsg = page.locator('div.MuiDialogContent-root');
      await expect(successMsg).toContainText('Enquiry registered successfully.');
      const text = await successMsg.textContent();
      const match = text.match(/Enquiry No:\s*(\S+)/);
      const EnquiryNo=match?match[1]:null;
      if (EnquiryNo) {
      console.log('✓ Enquiry Number captured:', EnquiryNo);
       } else
         {
           console.log('✗ Enquiry Number not found');
             }
    // Step 11: Click OK to close success dialog
    console.log('Step 11: Closing success dialog...');
    await page.getByRole('button', { name: 'OK' }).click();
    await page.waitForTimeout(500);
    
    console.log('\n========================================');
    console.log('All steps completed successfully!');
    console.log('========================================');
    
    // Keep browser open for a few seconds to see the result
    await page.waitForTimeout(3000);
    
  } catch (error) {
    console.error('Error occurred:', error.message);
    // Take a screenshot on error
    await page.screenshot({ path: 'C:/Users/veeramani/Desktop/playwright-mcp/screenshots/error-screenshot.png' });
    console.log('Screenshot saved as error-screenshot.png');
  } 
})