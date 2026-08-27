
import {test as baseTest} from '@playwright/test';

interface TestDataForOrder {
    username: string;
    password: string;
    productName: string;
};
export const customTest = baseTest.extend<{testDataForOrder:TestDataForOrder}>(
{
testDataForOrder :    {
    username: "rajqa@mailinator.com",
    password: "Qaworld@1",
    productName:"ADIDAS ORIGINAL"
    
    }

}

)




