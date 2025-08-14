const prisma = require('../config/db');

async function getUsersService() {
    return await prisma.user.findMany();
}

async function createUserService(data) {
    return await prisma.user.create({ data });
}

module.exports = {
    getUsersService,
    createUserService,
};
