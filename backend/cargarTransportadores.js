const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

const Transportador = require('./models/Transportador');


// Conectar a MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    console.log('Conectado a MongoDB ✅');

    // Datos de ejemplo
    const transportadores = [
      { nombre: 'Carlos López', correo: 'carlos@transporte.com' },
      { nombre: 'Ana Torres', correo: 'ana@logistica.com' },
      { nombre: 'Luis Martínez', correo: 'luis@envios.com' },
      { nombre: 'María Gómez', correo: 'maria@cargaexpress.com' }
    ];

    // Insertar si no existen
    for (const t of transportadores) {
      const existe = await Transportador.findOne({ correo: t.correo });
      if (!existe) {
        await Transportador.create(t);
        console.log(`✅ Transportador agregado: ${t.nombre}`);
      } else {
        console.log(`⚠️ Ya existe: ${t.nombre}`);
      }
    }

    mongoose.disconnect();
    console.log('Carga finalizada 🚚');
  })
  .catch(err => {
    console.error('Error al conectar:', err);
  });
