const mongoose = require('mongoose');
const User = require('../models/userModel');


const usuarioSchema = new mongoose.Schema({
  id: Number,
  nome: String,
  email: String,
  endereco: String,
  cidade: String,
  estado: String,
  pais: String,
}, { timestamps: true });

module.exports = mongoose.model('User', usuarioSchema,'user');
