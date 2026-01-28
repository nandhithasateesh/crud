const express = require("express");
const { Sequelize, DataTypes } = require("sequelize");

const app = express();
app.use(express.json());
const sequelize = new Sequelize("user_db", "nandhitha", "nand2005", {
  host: "localhost",
  dialect: "mysql"
});
const Product = sequelize.define("Product", {
  name: DataTypes.STRING,
  price: DataTypes.INTEGER
});

sequelize.sync()
  .then(() => console.log("DB connected & table created"))
  .catch(err => console.log(err));

app.post("/products", async (req, res) => {
  const product = await Product.create(req.body);
  res.json(product);
});

app.get("/products", async (req, res) => {
  const products = await Product.findAll();
  res.json(products);
});

app.put("/products/:id", async (req, res) => {
  await Product.update(req.body, {
    where: { id: req.params.id }
  });
  res.json({ message: "Updated" });
});

app.delete("/products/:id", async (req, res) => {
  await Product.destroy({
    where: { id: req.params.id }
  });
  res.json({ message: "Deleted" });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
