const ExcelJS = require("exceljs");
const { test, expect } = require('../fixtures/test');

async function writeExcelTest(serachText,replaceText,change,filePath) 
{

  const workbook = new ExcelJS.Workbook();

  await workbook.xlsx.readFile(filePath);

  const worksheet = workbook.getWorksheet("Sheet1");

  const output = await readExcel(worksheet,serachText,change)

  const cell = worksheet.getCell(output.row,output.column+change.colChange)

  cell.value = replaceText

  await workbook.xlsx.writeFile(filePath)

}

async function readExcel(worksheet,serachText) 
{
  let output = {row:-1,column:-1}

  worksheet.eachRow((row, rowNumber) => {

    row.eachCell((cell, colNumber) => {
    
      if(cell.value === serachText)
      {
       output.row = rowNumber
       
       output.column = colNumber
        
      }
    });
  });

  return output
}

//writeExcelTest("Kivi",500,{rowChange:0,colChange:2},"C:/Users/shiva/Downloads/excelTest.xlsx")

test('Upload download excel validation', async({page})=>
{
 
  const textSearch = 'Mango'

  const updatedValue = '350'

  await page.goto("https://rahulshettyacademy.com/upload-download-test/index.html")

  const downloadPromise = page.waitForEvent('download')

  await page.getByRole('button',{name:'Download'}).click()

  await downloadPromise
 
  await writeExcelTest(textSearch,350,{rowChange:0,colChange:2},"C:/Users/shiva/Downloads/download.xlsx")

  await page.locator("#fileinput").setInputFiles("C:/Users/shiva/Downloads/download.xlsx")

  const textlocator = page.getByText(textSearch)

  const desiredRow = await page.getByRole('row').filter({has:textlocator})

  await expect(desiredRow.locator("#cell-4-undefined")).toContainText(updatedValue)
  
  
})