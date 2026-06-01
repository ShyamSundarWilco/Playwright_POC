const { faker } = require('@faker-js/faker');

const loginData = {
    invalidUser: () => ({
        username: faker.internet.username(),
        password: faker.internet.password()
    }),

    invalidUsernameOnly: () => ({
        username: faker.internet.username(),
        password: 'admin123'
    }),

    invalidPasswordOnly: () => ({
        username: 'Admin',
        password: faker.internet.password()
    }),
};

module.exports = loginData;