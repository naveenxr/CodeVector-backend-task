require("dotenv").config();

const express = require("express");
const cors = require("cors");

const productRoutes = require("./routes/productRoutes");

const app = express();

app.use(cors());

app.use(express.json());

app.use("/products", productRoutes);
app.get("/health", (req, res) => {
  res.json({
    status: "ok",
    message: "API is running"
  });
});

app.get("/", (req, res) => {
  res.send("CodeVector Backend Running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on ${PORT}`);
}); 