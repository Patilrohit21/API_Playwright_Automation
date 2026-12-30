
import { test, expect } from '@playwright/test';

test('API 12 - Delete User Account', async ({ request }) => {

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

    // Delete account
    const response = await request.delete(
        'https://automationexercise.com/api/deleteAccount',
        {
            form: {
                email: email,
                password: 'Rohit@123'
            }
        }
    );

    const body = await response.json();

    expect(body.responseCode).toBe(200);
    expect(body.message).toBe('Account deleted!');

    console.log(body);
});
