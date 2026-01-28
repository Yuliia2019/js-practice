const axios = require('axios').default;

describe('Get account by userId', () => {
  test('Create user and get user by userId', async () => {
    const userName = `TestYuliia_${Date.now()}`;
    const password = 'TestYuliia12345!';

    // 1) Create user
    const createRes = await axios.post('https://bookstore.toolsqa.com/Account/v1/User', {
      userName,
      password,
    });

    expect(createRes.status).toBe(201);
    expect(createRes.data).toHaveProperty('userID');
    expect(createRes.data).toHaveProperty('username', userName);

    const userId = createRes.data.userID;
    expect(userId).toBeTruthy();
});
})