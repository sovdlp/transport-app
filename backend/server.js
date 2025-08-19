const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware global
app.use(cors());
app.use(express.json());

// Conexión a MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('Conectado a MongoDB ✅'))
  .catch((err) => console.error('❌ Error al conectar MongoDB:', err));

// Importar rutas
const authRoutes = require('./routes/auth');
const entregasRoutes = require('./routes/entregas');
const transportadorRoutes = require('./routes/transportadores');

// Usar rutas
app.use('/api/auth', authRoutes);
app.use('/api/entregas', entregasRoutes);
app.use('/api/transportadores', transportadorRoutes);

// Ruta raíz de prueba
app.get('/', (req, res) => {
  res.send('API funcionando');
});

// Iniciar servidor
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Servidor escuchando en el puerto ${PORT}`);
});
