const authService = require('../services/authService');
const userRepository = require('../repositories/userRepository');
const AppError = require('../utils/AppError');

async function register(req, res) {
    console.log('body recebido:', req.body);
    const user = await authService.register(req.body);
    res.status(201).json(user);
}

async function login(req, res) {
    console.log('body recebido:', req.body);
    const result = await authService.login(req.body);
    console.log('resultado do login:', result);
    res.json(result);
}

async function me(req, res) {
    console.log('user ID:', req.user.id);
    const user = await userRepository.findById(req.user.id);
    if (!user) throw new AppError('Usuário não encontrado.', 404, 'NOT_FOUND');
    res.json(user);
}

module.exports = { register, login, me };