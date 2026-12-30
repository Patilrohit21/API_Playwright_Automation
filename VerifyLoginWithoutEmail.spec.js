
import { test, expect } from '@playwright/test';

test('API 8 - Verify Login Without Email', async ({ request }) => {

    const response = await request.post(
        'https://automationexercise.com/api/verifyLogin',
        {
            form: {
                password: 'Rohit@123'
            }
        }
    );

    const body = await response.json();

    expect(body.responseCode).toBe(400);

    console.log(body);
});
