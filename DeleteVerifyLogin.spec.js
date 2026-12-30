
import { test, expect } from '@playwright/test';

test('API 9 - DELETE To Verify Login', async ({ request }) => {

    const response = await request.delete(
        'https://automationexercise.com/api/verifyLogin'
    );

    const body = await response.json();

    expect(body.responseCode).toBe(405);

    console.log(body);
});
