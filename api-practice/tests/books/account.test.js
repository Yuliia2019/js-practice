const axios = require('axios').default;

describe('Login', () => {
	test('Success login', async () => {
		const response = await axios.post('https://bookstore.toolsqa.com/Account/v1/Login', {
			userName: 'TestYuliia12345',
			password: 'TestYuliia12345!',
		});
	
		console.log(response.data);
		console.log(response.status);
		expect(response.status).toBe(200);
		expect(response.data).toHaveProperty('token');
	});
});

describe('Get account by userId', () => {
	test('Create user and get user by userId', async () => {
		const userName = `TestYuliia_${Date.now()}`;
		const password = 'TestYuliia12345!';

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
});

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
