const BaseController = require('./BaseController');
class UserController extends BaseController {
    async login(username, password) {
        return await this.axiosInstance.post('/Account/v1/Login', {
            username,
            password,
        });
    }
}

    module.exports = new UserController();