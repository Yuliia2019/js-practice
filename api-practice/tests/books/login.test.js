const axios = require('axios').default;

describe('Login', () => {

    test('Success login', async () => {
        const response = await axios.post('https://bookstore.toolsqa.com/Account/v1/Login',
                {userName: 'TestYuliia12345',
                 password: 'TestYuliia12345!' 
                });
        console.log(response.data);
        console.log(response.status);
        expect(response.status).toBe(200);
        expect(response.data).toHaveProperty('token');

})
})