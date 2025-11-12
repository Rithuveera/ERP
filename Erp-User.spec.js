const {test,expect}=require('playwright/test');


test('User Creation',async({page})=>
{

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

    // Step 3: Navigate to Master menu > User submenu
    console.log('Step 3: Navigating to User page...');
    
    // Expand sidebar if needed
     console.log('Step 2: Expanding Enquiry menu...');
    await page.getByRole('img', { name: 'logo' }).nth(11).click();
    await page.waitForTimeout(3000);
    console.log('Sidebar clicked and opened successfully');
    // Click on Master menu
    await page.click('text=Master');
    await page.waitForTimeout(500);
    console.log("Master Menu clicked successfully");
    
    // Click on User submenu
    await page.click('a[href="/master/user"]');
    await page.waitForLoadState('networkidle');
    console.log('User menu clicked successfully ');

    // Step 4: Click New User button
    console.log('Step 4: Clicking New User button...');
    await page.getByRole('button', { name: 'New User' }).click();
    await page.waitForLoadState('networkidle');
    console.log("New user button clicked successfully");

    // Step 5: Fill the user registration form
    console.log('Step 5: Filling user registration form...');
    
    // Fill Name
    await page.fill('input[name="name"]', 'AutomateUser');
    console.log('Name entered successfully ')
    
    // Fill Username
    await page.fill('input[name="username"]', 'Autousers');
    console.log('Username entered successfully');
    
    // Fill Email
    await page.fill('input[name="email"]', 'autousers@algoo.coms');
    console.log('Email entered successfully');
    
    // Fill Password
    await page.fill('#password', 'Admin@123');
    console.log('password entered successfully');
    
    // Fill Retype Password
    await page.fill('#retype_password', 'Admin@123');
    console.log('Retest password entered successfully ');
    
    // Status is already set to Active by default
    
    // Fill Contact Number
    await page.fill('#mobile', '7748101200');
    console.log('Contact number entered successfully');

    // Step 6: Select Branch - Select All
    console.log('Step 6: Selecting all branches...');
    await page.locator('button:has-text("Select...")').first().click();
    await page.waitForTimeout(500);
    
    // Click on "Select All" checkbox
    await page.getByRole('checkbox').first().click();
    await page.waitForTimeout(500);

    // Step 7: Select Default Branch
    console.log('Step 7: Selecting default branch...');
    const branchDropdown = page.locator('button:has-text("Select...")').first();
    await expect(branchDropdown).toBeEnabled({ timeout: 10000 });
    await branchDropdown.click();
    await page.getByRole('checkbox').first().click();
    await page.waitForTimeout(500);


    // Step 8: Save the form
    console.log('Step 8: Saving the user...');
    await page.click('button:has-text("Save")');
    await page.waitForTimeout(2000);

    // Step 9: Handle success dialog
    console.log('Step 9: Verifying user creation...');
    const successMessage = page.locator('h2:has-text("User Created")');
    await expect(successMessage).toHaveText('User Created', { timeout: 5000 });
    console.log('✓ User created successfully!');
   await page.locator('button:has-text("Ok")').click();
   console.log('✓ Dialog closed');
   console.log('\nAutomation completed successfully!');   
  
});


test('Edit User ',async({page})=>
{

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

    // Step 3: Navigate to Master menu > User submenu
    console.log('Step 3: Navigating to User page...');
    
    // Expand sidebar if needed
     console.log('Step 2: Expanding Enquiry menu...');
    await page.getByRole('img', { name: 'logo' }).nth(11).click();
    await page.waitForTimeout(3000);
    console.log('Sidebar clicked and opened successfully');
    // Click on Master menu
    await page.click('text=Master');
    await page.waitForTimeout(500);
    console.log("Master Menu clicked successfully");
    
    // Click on User submenu
    await page.click('a[href="/master/user"]');
    await page.waitForLoadState('networkidle');
    console.log('User menu clicked successfully ');

    // Step 4: Click New User button
    console.log('Step 4: Clicking New User button...');
    await page.getByRole('button', { name: 'New User' }).click();
    await page.waitForLoadState('networkidle');
    console.log("New user button clicked successfully");
})


test.only(' Customer-Master ',async({page})=>
{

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

    // Step 3: Navigate to Master menu > User submenu
    console.log('Step 3: Navigating to User page...');
    
     // Step 4: Click on Enquiry menu icon to expand
    
    console.log('Step 2: Expanding Enquiry menu...');
    await page.locator('img[src="/icons/Logo.svg"]').hover();
    await page.waitForTimeout(3000);
    console.log('Sidebar clicked and opened successfully');
    // Click on Master menu
    await page.click('text=Master');
    await page.waitForTimeout(500);
    console.log("Master Menu clicked successfully");
    
    // Click on User submenu
    await page.getByRole('link', { name: 'Customer-Master' }).click();
    await page.waitForLoadState('networkidle');
    console.log('Customer Master Menu clicked successfully ');

    // Step 4: Click New User button
    console.log('Step 4: Clicking New User button...');
    await page.getByRole('button', { name: 'New User' }).click();
    await page.waitForLoadState('networkidle');
    console.log("New user button clicked successfully");
})


