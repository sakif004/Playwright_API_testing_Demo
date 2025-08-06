import { test, expect } from '@playwright/test';
test('API GET request test', async ({ request }) => {

    const response = await request.get('https://jsonplaceholder.typicode.com/posts/1');
    expect(response.status()).toBe(200);

    const data = await response.json();
    expect(data).toHaveProperty('id', 1);
    expect(data).toHaveProperty('title');
    expect(data).toHaveProperty('body');

    const text = await response.text();
    expect(text).toContain('sunt');

    console.log(await response.json());

});

test('API POST request test', async ({ request }) => {
    const response = await request.post('https://jsonplaceholder.typicode.com/posts', {
        data: {
            title: 'Fahim',
            body: 'bar',
            userId: 1
        }
    });

    expect(response.status()).toBe(201);

    const data = await response.json();
    expect(data).toHaveProperty('id');
    expect(data).toHaveProperty('title', 'Fahim');
    expect(data).toHaveProperty('body', 'bar');
    expect(data).toHaveProperty('userId', 1);

    console.log(await response.json());
});