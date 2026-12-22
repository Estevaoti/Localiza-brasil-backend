require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const crypto = require('crypto');

const app = express();

// Permite a comunicação entre o aplicativo e o backend.
app.use(cors());
app.use(express.json({ limit: '10kb' }));

// Estrutura dos registros armazenados no MongoDB.
const registroSchema = new mongoose.Schema({
  estado: {
    type: String,
    required: true,
    trim: true
  },
  municipio: {
    type: String,
    required: true,
    trim: true
  },
  codigoIBGE: {
    type: Number,
    required: true
  },
  latitude: {
    type: Number,
    required: true,
    min: -90,
    max: 90
  },
  longitude: {
    type: Number,
    required: true,
    min: -180,
    max: 180
  }
}, {
  timestamps: true,
  collection: 'Registros'
});

const Registro = mongoose.model('Registro', registroSchema);

// Protege as rotas que recebem e exibem a localização.
function autorizar(req, res, next) {
  const chave = req.get('x-api-key') || '';
  const esperada = process.env.API_KEY || '';

  const a = Buffer.from(chave);
  const b = Buffer.from(esperada);

  if (!esperada || a.length !== b.length ||
      !crypto.timingSafeEqual(a, b)) {
    return res.status(401).json({
      erro: 'Acesso nao autorizado'
    });
  }

  next();
}

// Rota inicial para verificar o funcionamento da API.
app.get('/', (req, res) => {
  res.json({
    mensagem: 'API Localiza Brasil funcionando!',
    banco: mongoose.connection.readyState === 1
      ? 'Conectado'
      : 'Desconectado'
  });
});

// POST: recebe e salva um novo registro.
app.post('/registros', autorizar, async (req, res) => {
  try {
    const {
      estado,
      municipio,
      codigoIBGE,
      latitude,
      longitude
    } = req.body;

    const registro = await Registro.create({
      estado,
      municipio,
      codigoIBGE,
      latitude,
      longitude
    });

    res.status(201).json(registro);

  } catch (erro) {
    if (erro.name === 'ValidationError') {
      return res.status(400).json({
        erro: 'Dados invalidos ou incompletos'
      });
    }

    res.status(500).json({
      erro: 'Erro ao salvar registro'
    });
  }
});

// GET: consulta os registros salvos no banco.
app.get('/registros', autorizar, async (req, res) => {
  try {
    const registros = await Registro.find()
      .sort({ createdAt: -1 });

    res.status(200).json(registros);

  } catch (erro) {
    res.status(500).json({
      erro: 'Erro ao buscar registros'
    });
  }
});

// PUT: atualiza um registro existente.
app.put('/registros/:id', autorizar, async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        erro: 'ID invalido'
      });
    }

    const campos = [
      'estado',
      'municipio',
      'codigoIBGE',
      'latitude',
      'longitude'
    ];

    const dados = {};

    // Permite atualizar somente os campos autorizados.
    for (const campo of campos) {
      if (req.body[campo] !== undefined) {
        dados[campo] = req.body[campo];
      }
    }

    if (Object.keys(dados).length === 0) {
      return res.status(400).json({
        erro: 'Nenhum dado informado'
      });
    }

    const registro = await Registro.findByIdAndUpdate(
      id,
      { $set: dados },
      {
        new: true,
        runValidators: true
      }
    );

    if (!registro) {
      return res.status(404).json({
        erro: 'Registro nao encontrado'
      });
    }

    res.status(200).json(registro);

  } catch (erro) {
    if (erro.name === 'ValidationError' ||
        erro.name === 'CastError') {
      return res.status(400).json({
        erro: 'Dados invalidos'
      });
    }

    res.status(500).json({
      erro: 'Erro ao atualizar registro'
    });
  }
});

// DELETE: exclui um registro existente.
app.delete('/registros/:id', autorizar, async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        erro: 'ID invalido'
      });
    }

    const registro = await Registro.findByIdAndDelete(id);

    if (!registro) {
      return res.status(404).json({
        erro: 'Registro nao encontrado'
      });
    }

    res.status(200).json({
      mensagem: 'Registro excluido com sucesso'
    });

  } catch (erro) {
    res.status(500).json({
      erro: 'Erro ao excluir registro'
    });
  }
});


// Conecta ao MongoDB antes de iniciar o servidor.
async function iniciar() {
  try {
    if (!process.env.MONGODB_URI || !process.env.API_KEY) {
      throw new Error('Variaveis de ambiente ausentes');
    }

    await mongoose.connect(process.env.MONGODB_URI, {
      dbName: 'Localiza-brasil'
    });

    console.log('MongoDB conectado com sucesso!');

    const PORT = process.env.PORT || 3000;

    app.listen(PORT, '0.0.0.0', () => {
      console.log('Servidor rodando na porta ' + PORT);
    });

  } catch (erro) {
    console.error('Falha ao iniciar:', erro.name);
    process.exit(1);
  }
}

iniciar();
