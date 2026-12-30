
import { test, expect } from '@playwright/test';

test('API 13 - Update User Account', async ({ request }) => {

    const email = `rohit${Date.now()}@gmail.com`;

    // Create account first
    const createResponse = await request.post(
        'https://automationexercise.com/api/createAccount',
        {
            form: {
                name: 'Rohit Patil',
                email: email,
                password: 'Rohit@123',
                title: 'Mr',
                birth_date: '12',
                birth_month: '7',
                birth_year: '2003',
                firstname: 'Rohit',
                lastname: 'Patil',
                company: 'ABC',
                address1: 'Pune',
                address2: 'Maharashtra',
                country: 'India',
                zipcode: '411001',
                state: 'Maharashtra',
                city: 'Pune',
                mobile_number: '9876543210'
            }
        }
    );

    expect((await createResponse.json()).responseCode).toBe(201);

    // Update account
    const response = await request.put(
        'https://automationexercise.com/api/updateAccount',
        {
            form: {
                name: 'Rohit Updated',
                email: email,
                password: 'Rohit@123',
                title: 'Mr',
                birth_date: '12',
                birth_month: '7',
                birth_year: '2003',
                firstname: 'Rohit',
                lastname: 'Updated',
                company: 'XYZ',
                address1: 'Pune',
                address2: 'Maharashtra',
                country: 'India',
                zipcode: '411001',
                state: 'Maharashtra',
                city: 'Pune',
                mobile_number: '9876543210'
            }
        }
    );

    const body = await response.json();

    expect(body.responseCode).toBe(200);
    expect(body.message).toBe('User updated!');

    console.log(body);
});
