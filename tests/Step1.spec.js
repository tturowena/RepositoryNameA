const {test, expect} = require('@playwright/test');
const { Agent } = require('http');
const { getDefaultAutoSelectFamilyAttemptTimeout } = require('net');
const { text, json } = require('stream/consumers');

const { chromium } = require('playwright');
const readline = require('readline');
const path = require('path');

test('Step 2 to 7', async({page, context}) =>{    
    //--------------------------------  Step 2--------------------------------------------------------------------------------------------       
    await page.goto('https://ttu.focusschoolsoftware.com/dev/Modules.php?force_package=SIS&modname=Importer/index.php');
    
    const inputField = page.locator('#username-input');
    await inputField.fill("rowena.lota");

    const heading = page.getByRole('heading', { name: 'Importer' });
    await heading.waitFor();

    await page.locator('button:has-text("ADMIN")').click();

    await page.locator('button:has-text("CONFIGURE IMPORT KEYS")').click();

    let step23_dd_table = await page.locator('#importer-keys-table-placeholder').locator("#importerKeysTables");    
    step23_dd_table.click();

    const step23_list_table = page.locator('.swift-box-option-filter-input');    
    await step23_list_table.fill('students');
    await step23_list_table.press('Tab');
    

    let step2_dd_importantKey = await page.locator('#importer-primary-keys-placeholder').locator("#importer-primary-keys");    
    step2_dd_importantKey.click();

    const step2_list_importantKey = page.locator('.swift-box-option-filter-input');    
    await step2_list_importantKey.fill('External School Local Student ID (custom_l1638)');
    await step2_list_importantKey.press('Tab');

    const Step2Save = page.locator('#importer-keys-stage', { hasText: 'SAVE' });
    await Step2Save.locator('.importer-keys-save').click();

    const Step3Exit1 = page.locator('#importer-keys-stage', { hasText: 'EXIT' });
    await Step3Exit1.locator('.exit-back').click();

    const Step3Exit2 = page.locator('#importer-admin-stage', { hasText: 'EXIT' });
    await Step3Exit2.locator('.importer-keys-importer').click();

    let step3_dd_table = await page.locator('#importer-template-placeholder').locator("#importer-template");    
    step3_dd_table.click();
    const step3_list_table = page.locator('.swift-box-option-filter-input');    
    await step3_list_table.fill('students');
    await step3_list_table.press('Tab');
 
    await page.locator('#importer-upload-file').setInputFiles('C:/temp/demographics.csv');

    await page.locator('#importer-method').click();
    const step3_list_method = page.locator('.swift-box-option-filter-input');    
    await step3_list_method.fill('Update or Insert');
    await step3_list_method.press('Tab');

    await page.locator('#importer-primary-method').click();
    const step3_list_PrimaryKey  = page.locator('.swift-box-option-filter-input');    
    await step3_list_PrimaryKey.fill('Custom');
    await step3_list_PrimaryKey.press('Tab');
    const Step3_btn_start = page.locator('#importer-settings', { hasText: 'START' });
    await Step3_btn_start.locator('.importer-next').click();
    
    let Step4_pageWithLoad = page.locator('#importer-mapping', { hasText: 'LOAD' });
    await Step4_pageWithLoad.locator('.importer-mapping-open-load-dialog').click();

    await page.pause();

    await page.keyboard.press('Enter');


    await page.locator('#importer-mapping-template-load').click();
    const step4_list_SelectTemplate = page.locator('.swift-box-option-filter-input');    
    await step4_list_SelectTemplate.fill('DEMOGRAPHICS INTL TTUK12');
    await step4_list_SelectTemplate.press('Tab');

    let Step4_btn_LoadTemplate = page.locator('.template', { hasText: 'Load Template' });
    await Step4_pageWithLoad.locator('.importer-mapping-close-load-dialog').click();

    await page.waitForTimeout(2000);
    let Step4_btn_Next = page.locator('#importer-mapping', { hasText: 'NEXT' });
    await Step4_pageWithLoad.locator('.importer-next').click();

    const Step5_btn_validate = page.locator('#importer-verify', { hasText: 'Validate' });
    await Step5_btn_validate.locator('#validate-next').click();
    await page.waitForTimeout(2000);
    const numbers = ['1', '2', '3', '4', '5', '6', '7', '8', '9'];
    const invalidRows = await page.locator('#importer-begin').locator('.stat').locator('tr:nth-child(3)').locator('td:nth-child(2)').innerText();    
    let invalidData;
    let isInvalidDataFound = false;

    for (let i = 0; i < invalidRows.length; i++) {

        let numberToFind  = invalidRows[i];        
        invalidData       = numbers.find(number => number === numberToFind);
        console.log(`Found an invalid data: ${invalidData}`);
        if (invalidData) {
          
          isInvalidDataFound = true;
          console.log(`Found an invalid data: ${invalidData}`);
          break;
          //await page.close();          
        }
    }
    
    if (!isInvalidDataFound) {
      const Step5_btn_import = page.locator('#importer-begin', { hasText: 'Import' });
      //await expect(Step5_btn_import).toBeDisabled();
      await Step5_btn_import.locator('.importer-next-final').click();
      await page.waitForTimeout(2000)
      await page.goto('https://ttu.focusschoolsoftware.com/dev/Modules.php?force_package=SIS&modname=Importer/index.php'); 
      let step6_dd_tool = await page.locator('#importer-template-placeholder').locator("#importer-template");    
          step6_dd_tool.click();
          const step6_list_table = page.locator('.swift-box-option-filter-input');    
          await step6_list_table.fill('Import File into Blank Table');
          await step6_list_table.press('Tab');
          await page.locator('#importer-upload-file').setInputFiles('C:/temp/address.csv');

          await page.locator('#importer-method').click();
          const step6_list_method = page.locator('.swift-box-option-filter-input');    
          await step6_list_method.fill('Insert Only');
          await step6_list_method.press('Tab');
          
          await page.locator('#importer-blank-table').fill('intl_addresses_data_dump');

          const Step6_btn_start = page.locator('#importer-settings', { hasText: 'START' });
          await Step6_btn_start.locator('.importer-next').click();
          await page.waitForTimeout(2000);
          const Step6_btn_process = page.locator('#importer-verify', { hasText: 'Process' });
          await Step6_btn_process.locator('.importer-next-final').click();
          await page.waitForTimeout(3000);    

          const Step7_btn_Return = page.locator('#importer-complete', { hasText: 'Return' });
          await Step7_btn_Return.locator('.importer-done').click();

          let step7_dd_tool = await page.locator('#importer-template-placeholder').locator("#importer-template");    
          step7_dd_tool.click();
          const step7_list_table = page.locator('.swift-box-option-filter-input');    
          await step7_list_table.fill('Import File into Blank Table');
          await step7_list_table.press('Tab');
      
          await page.locator('#importer-upload-file').setInputFiles('C:/temp/contact.csv');

          await page.locator('#importer-method').click();
          const step7_list_method = page.locator('.swift-box-option-filter-input');    
          await step7_list_method.fill('Insert Only');
          await step7_list_method.press('Tab');
          
          await page.locator('#importer-blank-table').fill('intl_contacts_data_dump');

          const Step7_btn_start = page.locator('#importer-settings', { hasText: 'START' });
          await Step7_btn_start.locator('.importer-next').click();
          await page.waitForTimeout(2000);
          const Step7_btn_process = page.locator('#importer-verify', { hasText: 'Process' });
          await Step7_btn_process.locator('.importer-next-final').click(); 
              
    } 
    await page.waitForTimeout(2000);
    await page.goto('https://ttu.focusschoolsoftware.com/dev/Modules.php?force_package=SIS&modname=Reports/DistrictReports.php#!run/1444'); // Playwright Step 8.1
    
});
