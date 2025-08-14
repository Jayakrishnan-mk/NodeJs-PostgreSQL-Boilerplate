const express = require('express');
const router = express.Router();
const validate = require('../middlewares/dtoValidation');
const { getUsers, createUser } = require('../controllers/user.controller');
const userDto = require('../dto/user.input');

// routes
router.get('/users', getUsers);
router.post('/users', validate(userDto), createUser);

module.exports = router;