
import { test, expect } from '@playwright/test';

test('API 6 - Search Product Without Parameter', async ({ request }) => {

    const response = await request.post(
        'https://automationexercise.com/api/searchProduct'
    );

    const body = await response.json();

    expect(body.responseCode).toBe(400);

    console.log(body);
});
