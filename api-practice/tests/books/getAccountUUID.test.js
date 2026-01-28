const axios = require('axios').default;

describe('Get account by userId', () => {
  test('Get account by userId', async () => {
    const listUser = await axios.get('https://bookstore.toolsqa.com/Account/v1/User');
    expect(listUser.status).toBe(200);

    const uuid = listUser.data.user[0].uuid;
    expect(uuid).toBeTruthy();

    const userUUID = await axios.get('https://bookstore.toolsqa.com/Account/v1/User', {
      params: { UUID: uuid },
    });
    expect(userUUID.status).toBe(200);
    expect(userUUID.data).toHaveProperty('userId', uuid);
    expect(userUUID.data).toHaveProperty('username');
    expect(userUUID.data).toHaveProperty('books');
  });
});