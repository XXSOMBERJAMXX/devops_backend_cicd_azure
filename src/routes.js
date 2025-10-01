import { Router } from "express";

const router = Router();

// Datos simulados
let items = [
  { id: 1, name: "Item 1", description: "Primer item" },
  { id: 2, name: "Item 2", description: "Segundo item" }
];


router.get("/items", (req, res) => {
  res.json(items);
});

// GET - obtener por id
router.get("/items/:id", (req, res) => {
  const { id } = req.params;
  const item = items.find(i => i.id === parseInt(id));
  item ? res.json(item) : res.status(404).json({ message: "Item no encontrado" });
});

// POST - crear
router.post("/items", (req, res) => {
  const { name, description } = req.body;
  const newItem = { id: items.length + 1, name, description };
  items.push(newItem);
  res.status(201).json(newItem);
});

// PUT - actualizar
router.put("/items/:id", (req, res) => {
  const { id } = req.params;
  const { name, description } = req.body;
  const index = items.findIndex(i => i.id === parseInt(id));
  if (index !== -1) {
    items[index] = { id: parseInt(id), name, description };
    res.json(items[index]);
  } else {
    res.status(404).json({ message: "Item no encontrado" });
  }
});

// DELETE - eliminar
router.delete("/items/:id", (req, res) => {
  const { id } = req.params;
  const index = items.findIndex(i => i.id === parseInt(id));
  if (index !== -1) {
    const deleted = items.splice(index, 1);
    res.json(deleted[0]);
  } else {
    res.status(404).json({ message: "Item no encontrado" });
  }
});

export default router;
