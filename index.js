const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

let libros = [
  { id: 1, titulo: 'Cien años de soledad', autor: 'Gabriel García Márquez', año: 1967 },
  { id: 2, titulo: '1984', autor: 'George Orwell', año: 1949 },
  { id: 3, titulo: 'El principito', autor: 'Antoine de Saint-Exupéry', año: 1943 }
];

// GET todos los libros
app.get('/api/libros', (req, res) => {
  res.json(libros);
});

// GET un libro por ID
app.get('/api/libros/:id', (req, res) => {
  const idBuscado = parseInt(req.params.id);
  const libro = libros.find(function(l) {
    return l.id === idBuscado;
  });
  if (!libro) {
    return res.status(404).json({ error: 'Libro no encontrado' });
  }
  res.json(libro);
});

// POST: crear nuevo libro
app.post('/api/libros', (req, res) => {
  const titulo = req.body.titulo;
  const autor = req.body.autor;
  const año = req.body.año;

  if (!titulo || !autor) {
    return res.status(400).json({ error: 'titulo y autor son obligatorios' });
  }

  let maxId = 0;
  for (let i = 0; i < libros.length; i++) {
    if (libros[i].id > maxId) {
      maxId = libros[i].id;
    }
  }

  const nuevoLibro = {
    id: maxId + 1,
    titulo: titulo,
    autor: autor,
    año: año ? año : new Date().getFullYear()
  };

  libros.push(nuevoLibro);
  res.status(201).json(nuevoLibro);
});

// PUT: actualizar libro por ID (SIN OPERADOR ...)
app.put('/api/libros/:id', (req, res) => {
  const idBuscado = parseInt(req.params.id);
  let indice = -1;

  for (let i = 0; i < libros.length; i++) {
    if (libros[i].id === idBuscado) {
      indice = i;
      break;
    }
  }

  if (indice === -1) {
    return res.status(404).json({ error: 'Libro no encontrado' });
  }

  // Actualizar solo los campos que vengan en el body
  if (req.body.titulo !== undefined) {
    libros[indice].titulo = req.body.titulo;
  }
  if (req.body.autor !== undefined) {
    libros[indice].autor = req.body.autor;
  }
  if (req.body.año !== undefined) {
    libros[indice].año = req.body.año;
  }

  res.json(libros[indice]);
});

// DELETE: eliminar libro por ID
app.delete('/api/libros/:id', (req, res) => {
  const idBuscado = parseInt(req.params.id);
  let indice = -1;

  for (let i = 0; i < libros.length; i++) {
    if (libros[i].id === idBuscado) {
      indice = i;
      break;
    }
  }

  if (indice === -1) {
    return res.status(404).json({ error: 'Libro no encontrado' });
  }

  const eliminado = libros.splice(indice, 1)[0];
  res.json({ mensaje: 'Libro eliminado', libro: eliminado });
});




const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Servidor corriendo en puerto ${PORT}`);
});

