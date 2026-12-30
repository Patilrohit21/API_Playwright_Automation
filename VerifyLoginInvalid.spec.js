
import { test, expect } from '@playwright/test';

test('API 10 - Verify Login With Invalid Details', async ({ request }) => {

    const response = await request.post(
        'https://automationexercise.com/api/verifyLogin',
        {
            form: {
                email: 'invaliduser123@gmail.com',
                password: 'WrongPassword123'
            }
        }
    );

    const body = await response.json();

    expect(body.responseCode).toBe(404);
    expect(body.message).toBe('User not found!');

    console.log(body);
});
