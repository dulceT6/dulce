import express from "express";

const app = express();

app.use(express.json());

const productos = [
  { id: 1, producto: "guitarra ", precio: 1000000, modelo: "telecaster" },
  { id: 2, producto: "cuerda", precio: 7000, modelo: "d'addario" },
  { id: 3, producto: "amplificador", precio: 100000, modelo: "marshall" },
  { id: 4, producto: "bajo", precio: 300000, modelo: "yamaha" },
];

app.get("/", (req, res) => {
  res.send("hola mundo");
});

app.get("/producto", (req, res) => {
  res.json(productos);
});

app.post("/producto", (req, res) => {
  const { producto, precio, modelo } = req.body;
  const newProducto = { id: productos.length + 1, producto, precio, modelo };
  productos.push(newProducto);
  res.status(201).json(newProducto);
});

app.put("/producto/:id", (req, res) => {
  const { id } = req.params;
  const { producto, precio, modelo } = req.body;
  const productoencontrado = productos.find(
    (producto) => producto.id === parseInt(id),
  );
  if (!productoencontrado) {
    return res.status(404).json({ error: "Producto not found" });
  }
  productoencontrado.producto = producto;
  productoencontrado.precio = precio;
  productoencontrado.modelo = modelo;
  res.json(productoencontrado);
});

app.delete("/producto/:id", (req, res) => {
  const { id } = req.params;
  const productoIndex = productos.findIndex(
    (producto) => producto.id === parseInt(id),
  );
  if (productoIndex === -1) {
    return res.status(404).json({ error: "Producto not found" });
  }
  productos.splice(productoIndex, 1);
  res.status(200).json({ message: "Producto deleted successfully" });
});

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});


// nueva linea de codigo