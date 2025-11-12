
const { test, expect } = require('@playwright/test');
const BASE_URL = 'https://datnext-qa.algosium.com';
const VALID_USERNAME = 'Veera';
const VALID_PASSWORD = 'Rithu@11';

test("Enquiry creation",async ({page}) => {
  
     // Step 1: Navigate to the login page
     await page.goto(`${BASE_URL}/login`);
    await page.waitForLoadState('networkidle');

    // Login 

        await page.getByRole('textbox', { name: 'Enter your username' }).fill(VALID_USERNAME);
        await page.getByRole('textbox', { name: 'Your password' }).fill(VALID_PASSWORD);
        await page.getByRole('button', { name: 'Login' }).click();
    
    // Note: The page redirected to dashboard - user is already logged in
    await page.waitForLoadState('networkidle');
    console.log('Already logged in, on dashboard page');
          
    // Step 2: Click on Enquiry menu icon to expand
    
    console.log('Step 2: Expanding Enquiry menu...');
    await page.locator('img[src="/icons/Logo.svg"]').hover();
    await page.waitForTimeout(3000);

    // Step 3: Click on Enquiry menu item to see submenu
    console.log('Step 3: Opening Enquiry submenu...');
    await page.locator('div').filter({ hasText: /^Enquiry$/ }).first().click();
    await page.waitForTimeout(1000);


    // Step 4: Click on Internal Enquiry
    console.log('Step 4: Clicking on Internal Enquiry...');
    await page.getByRole('link', { name: 'Internal Enquiry' }).click();
    await page.waitForLoadState('networkidle');
    console.log('Internal Enquiry page loaded');

    // Step 5: Click on New Enquiry button
    console.log('Step 5: Clicking New Enquiry button...');
    await page.click('.common_btnPrimary__kVCfe.button_secondaryButton__Gj431');
    await page.waitForLoadState('networkidle');
    console.log('New Enquiry form opened');

    // Step 6: Select Enquiry Type as "Project"
   console.log('Step 6:Select the Enquiry type')
     await page.locator('div.css-1mr93vp-control').nth(0).click();
     await page.getByRole('option', { name: 'Project' }).click();
     console.log('Enquiry Type selected: Project');
   
    // Step 7: Select Log Category as "CI - Cathodic Installations"
    console.log('Step 7: Selecting Log Category - CI - Cathodic Installations...');

    await page.locator('div.css-19bb58m input').nth(1).click();
    console.log('test');
    await page.waitForTimeout(500);
    await page.getByRole('option', { name: 'CI - Cathodic Installations' }).click();
    console.log('Log Category selected: CI - Cathodic Installations');

    // Step 8: Select Priority as "B - Potential"
    console.log('Step 8: Selecting Priority - B - Potential...');
     await page.locator('div.css-19bb58m input').nth(2).click();
     await page.waitForTimeout(500);
    await page.getByRole('option', { name: 'B - Potential' }).click();
    console.log('Priority selected: B - Potential');

    // Step 9: Select Customer as "Autocus"
    console.log('Step 9: Selecting Customer - Customer...');
    await  page.locator('div.css-19bb58m input').nth(3).click();
    await page.waitForTimeout(500);
    await page.getByRole('option', { name: 'Autocus'}).click();
    await page.waitForTimeout(1000);

    // Step 10: Enter Customer Reference as "CR123"
    console.log('Step 10: Entering Customer Reference - CR123...');
    await page.locator('#contractorReference').click();
    await page.locator('#contractorReference').fill('CR123');
    console.log('Customer Reference entered: CR123');

    // Step 11: Select Client as "Kan"
    console.log('Step 11: Selecting Client - Kan...');
    await  page.locator('div.css-19bb58m input').nth(4).click();
    await page.waitForTimeout(500)
    await page.getByRole('option', { name: 'Kan' }).click();
    console.log('Client selected: Kan');
    await page.waitForTimeout(1000);

    // Step 12: Search for Customer Contact "Sel"
    const input = page.getByRole('textbox', { name: 'Search Contacts' });
    await input.click();
     await input.type('habscont', { delay: 100 });
     await page.waitForTimeout(500);
     const option = page.locator(`body >> text=habscont`).first();
     await option.waitFor({ state: 'visible', timeout: 5000 });
     await option.click();
     console.log('✅ Customer contact : customer selected successfully');

     await page.locator('span', { hasText: 'habscont' }).nth(2).click();
     await page.waitForTimeout(1000);
     console.log('✅ Customer contact "habshan con" selected successfully');

     // Step 13 : Maer as Completed 
     console.log ( 'Select as Mark as completed ');
     await page.getByRole('button', { name: 'Mark as Default' }).click();
     console.log('Mark as defalut selected as successfully');


     // Step 17: Enter Project Title
    console.log('Step 17: Entering Project Title - automation enquiry test...');
    await page.locator('#projectTitle').fill('automation enquiry');
    console.log('Project Title entered: automation enquiry');

    // Step 18: Enter Tender No
    console.log('Step 18: Entering Tender No - TN32...');
    await page.locator('#tenderNo').fill('TN12');
    console.log('Tender No entered: TN12');

    // Step 19: Select Country as "Uae"
    console.log('Step 19: Selecting Country - Uae...');
    await  page.locator('div.css-19bb58m input').nth(5).click();
    await page.waitForTimeout(500);
    await page.getByRole('option', { name: 'Uae' }).click();
    console.log('Country selected: Uae (Region auto-filled: UAE)');
    await page.waitForTimeout(1000);

    // Step 20: Search and select Scope as "Instant-off potential measurement"
    console.log('Step 20: Selecting Scope - "Instant-off" potential measurement...');
    await page.getByRole('textbox', { name: 'Search Scope' }).fill('Instant-off');
    await page.getByRole('button', { name: 'Search' }).nth(1).click();
    await page.waitForTimeout(2000);
    console.log('Scope selected: "Instant-off" potential measurement');

    // Step 21: Enter Description
    console.log('Step 21: Entering Description - Automation tested...');
    await page.locator('#Description').fill('Automation tested');
    console.log('Description entered: Automation tested');

    // Step 22 : Select the received date 
       console.log('Step 22: Select the received Date  - "24-oct-2025"');
       const receivedDateContainer = page.locator('label:text("Received Date")').locator('..'); 
       await receivedDateContainer.locator('input.sc-hvigdm.jWisRg').click();
       await page.click('.react-datepicker__day--024');
       console.log('Select the received Date  - "24-oct-2025"');

      //Step 23 : Select Last date 
       console.log('Step 23: Select the Last date - "30-Oct-2025"...');
       const LastdateContainer = page.locator('label:text("Last Date")').locator('..');
      // Click the input to open the datepicker
       await LastdateContainer.locator('input.sc-hvigdm.jWisRg').click();

      // Wait for the correct date element to appear and click it
       const lastDate = page.locator('[aria-label="Choose Thursday, October 30th, 2025"]');
       await lastDate.waitFor({ state: 'visible', timeout: 5000 });
       await lastDate.click();
       console.log('Selected the Last date - "30-Oct-2025"');


       // Step 23: Select the Sales Engineer

       console.log('Step 24: Select the Seles engineer- "Veeramani"...');
       await page.locator('div.css-19bb58m input').nth(6).click();
       await page.waitForTimeout(500);
       await page.getByRole('option', { name: 'Veeramani' }).click();
       console.log('Select the Seles engineer- "Veeramani"...');

       //Step 24: Select the Estimation Co-ordinator 

       console.log('Step 24: Select the Estimation Co-ordinator - "Veeramani"...');
       await page.locator('div.css-19bb58m input').nth(7).click();
       await page.waitForTimeout(500);
       await page.getByRole('option', { name: 'Veeramani' }).click();
       console.log('Select the Estimation Co-ordinator - "Veeramani"...');

       //Step 25: Select Proposal Engineer 
       
       console.log('Step 24: Select the Proposal Engineer - "Veeramani"...');
       await page.locator('div.css-19bb58m input').nth(8).click();
       await page.waitForTimeout(500);
       await page.getByRole('option', { name: 'Veeramani' }).click();
       console.log('Select the Estimation Co-ordinator - "Veeramani"...');

       //Step 26:  Select the followup watcher
       await page.locator('input[placeholder="Search Users"]').click();      
      const adminOption = page.locator('.ChipSelector_dropdownList__N0ZPo a[role="option"]', { hasText: /admin/i });
      await adminOption.first().click({ force: true });
      console.log('✅ Follow-up watcher "Admin" selected successfully');

      // Step 27 : Enter the Remarks 

      console.log("Step 27 : Enter the Remarks ");
      await page.locator('#Remarks').fill('This is a test remark for enquiry automation.');
      console.log("Enter the Remarks :This is a test remark for enquiry automation ");


      //Step 27 : Click Save Option 

      console.log('Step 26: Click Save Option ');
      await page.getByRole('button', { name: 'Save' }).click();
      console.log('Save button clicked ')
      await expect(page.getByRole('heading', { name: 'Enquiry Created' })).toBeVisible();
      const successMsg = page.locator('div.MuiDialogContent-root');
      await expect(successMsg).toContainText('Enquiry registered successfully.');
      const text = await successMsg.textContent();
      const match = text.match(/Enquiry No:\s*(\S+)/);
      const EnquiryNo=match?match[1]:null;
     
if (EnquiryNo) {
  console.log('✓ Enquiry Number captured:', EnquiryNo);
} else {
  console.log('✗ Enquiry Number not found');
}
 
});