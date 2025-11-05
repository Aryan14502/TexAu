import express from "express";
import db from "./db.js";

const app = express();
app.use(express.json());

// Get all fields
app.get("/fields", async (req, res) => {
  await db.read();
  res.json(db.data.fields);
});

// Add or update a field
app.post("/fields", async (req, res) => {
  const { id, variable_name, datatype, required, hide, setvalue } = req.body;
  await db.read();

  db.data.fields[id] = { id, variable_name, datatype, required, hide, setvalue };
  await db.write();

  res.status(201).json({ message: "Field saved successfully", field: db.data.fields[id] });
});

// Get all rules
app.get("/rules", async (req, res) => {
  await db.read();
  res.json(db.data.rules);
});

// Add or update a rule
app.post("/rules", async (req, res) => {
  const { id, variable_name, datatype, operator, value, composition } = req.body;
  await db.read();

  db.data.rules[id] = { id, variable_name, datatype, operator, value, composition };
  await db.write();

  res.status(201).json({ message: "Rule saved successfully", rule: db.data.rules[id] });
});

// Get a single field or rule
app.get("/:type/:id", async (req, res) => {
  const { type, id } = req.params;
  await db.read();

  if (!["fields", "rules"].includes(type)) {
    return res.status(400).json({ error: "Invalid type" });
  }

  const item = db.data[type][id];
  if (!item) return res.status(404).json({ error: `${type.slice(0, -1)} not found` });

  res.json(item);
});

app.listen(5000, () => console.log("✅ Server running on port 5000"));
