
import { test, expect } from '@playwright/test';

test('API 11 - Create User Account', async ({ request }) => {

    const response = await request.post(
        'https://automationexercise.com/api/createAccount',
        {
            form: {
                name: 'Rohit Patil',
                email: `rohit${Date.now()}@gmail.com`,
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

    const body = await response.json();

    expect(body.responseCode).toBe(201);
    expect(body.message).toBe('User created!');

    console.log(body);
});
