const Entrega = require('../models/Entrega');

exports.crearEntrega = async (req, res) => {
  try {
    const { transportador, direccionEntrega, fechaEntrega, observaciones } = req.body;

    const nuevaEntrega = new Entrega({
      transportador,
      direccionEntrega,
      fechaEntrega,
      observaciones,
      creadaPor: req.usuario.id
    });

    await nuevaEntrega.save();

    res.status(201).json({ mensaje: 'Entrega creada correctamente', entrega: nuevaEntrega });
  } catch (err) {
    console.error(err);
    res.status(500).json({ mensaje: 'Error al crear la entrega' });
  }
};

exports.listarEntregas = async (req, res) => {
  try {
    const entregas = await Entrega.find().sort({ fechaEntrega: 1 });
    res.json(entregas);
  } catch (err) {
    console.error(err);
    res.status(500).json({ mensaje: 'Error al obtener las entregas' });
  }
};

exports.entregasPorTransportador = async (req, res) => {
  try {
    const { nombre } = req.params;
    const entregas = await Entrega.find({ transportador: nombre }).sort({ fechaEntrega: 1 });
    res.json(entregas);
  } catch (err) {
    console.error(err);
    res.status(500).json({ mensaje: 'Error al obtener las entregas del transportador' });
  }
};
