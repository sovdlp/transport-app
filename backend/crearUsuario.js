require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');

const crearUsuario = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Conectado a MongoDB');

    const contraseñaPlano = '123456';
    const contraseñaHasheada = await bcrypt.hash(contraseñaPlano, 10);

    const nuevoUsuario = new User({
      nombre: 'Sergio Valencia',
      email: 'svalencia@rochembiocare.com',
      contraseña: contraseñaHasheada
    });

    await nuevoUsuario.save();
    console.log('✅ Usuario creado con éxito');
    process.exit();
  } catch (error) {
    console.error('❌ Error al crear usuario:', error);
    process.exit(1);
  }
};

crearUsuario();
