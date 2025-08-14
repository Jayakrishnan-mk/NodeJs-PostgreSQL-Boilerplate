
const { getUsersService, createUserService } = require('../services/user.service');

const getUsers = async (req, res) => {
    try {
        const users = await getUsersService();
        res.json(users);
    } catch (error) {
        res.status(500).json({ error: 'An error occurred while fetching users.' });
    }
};

const createUser = async (req, res) => {
    try {
        const newUser = await createUserService(req.body);
        res.status(201).json(newUser);
    } catch (error) {
        res.status(500).json({ error: 'An error occurred while creating the user.' });
    }
};

module.exports = {
    getUsers,
    createUser,
};