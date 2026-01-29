import express from "express";

const app = express();
const port = 3000;
app.use(express.json());

// 200 OK → successful GET / PUT
// 201 Created → POST only
// 204 No Content → DELETE (no response body)

// app.get("/", (req, res) => {
//   res.send({ message: "Hello world" });
// });

// app.get("/ice-tea", (req, res) => {
//   res.send({ message: "What ice tea would you prefer?" });
// });

// app.get("/twitter", (req, res) => {
//   res.send({ message: "dhanushtwittdotcom" });
// });

let teaData = [];
let nextId = 1;

// get all teas
app.get("/teas", (req, res) => {
  res.status(201).send(teaData);
});

// add a new tea
app.post("/teas", (req, res) => {
  const { name, price } = req.body;
  if (!name || !price) {
    return res.status(400).send({ message: "Name and price required" });
  }
  const newTea = { id: nextId++, name, price };
  teaData.push(newTea);
  res.status(201).send(newTea);
});

// get a specific tea based on tea id
app.get("/teas/:id", (req, res) => {
  const teaId = parseInt(req.params.id);
  const tea = teaData.find((t) => t.id === teaId);
  if (!tea) {
    return res.status(404).send({ error: "Tea not found!" });
  }
  res.status(201).send({ success: tea });
});

// update tea
app.put("/teas/:id", (req, res) => {
  const tea = teaData.find((t) => t.id === parseInt(req.params.id));
  if (!tea) {
    return res.status(404).send("Tea not found");
  }
  const { name, price } = req.body;
  if (name !== undefined) tea.name = name;
  if (price !== undefined) tea.price = price;
  res.status(200).send(tea);
});

// delete tea
app.delete("/teas/:id", (req, res) => {
  const teaId = Number(req.params.id);
  const initialLength = teaData.length;

  teaData = teaData.filter((t) => t.id !== teaId);

  if (teaData.length === initialLength) {
    return res.status(404).send({ message: "Tea not found" });
  }
  // res.status(204).send()  -> 204 No Content → DELETE (no response body)
  res.status(200).send(teaData);
});

app.listen(port, () => {
  console.log(`Server is running at port: ${port}...`);
});
