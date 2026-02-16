// IMPORTS
const express = require("express")
require("./connection")
const stuModel = require("./model/student")
const cors = require("cors")

// INITIALIZE
const app = express()

// MIDDLEWARE
app.use(express.json())
app.use(cors())

// TEST ROUTE
app.get("/", (req, res) => {
  res.send("Hello World")
})

/* ---------------- ADD ---------------- */
app.post("/add", async (req, res) => {
  try {
    await new stuModel(req.body).save()
    res.status(200).send("Data added successfully")
  } catch (error) {
    res.status(500).send(error.message)
  }
})

/* ---------------- VIEW ---------------- */
app.get("/view", async (req, res) => {
  try {
    const data = await stuModel.find()
    res.status(200).json(data)
  } catch (error) {
    res.status(500).send(error.message)
  }
})

/* ---------------- DELETE ---------------- */
app.delete("/remove/:id", async (req, res) => {
  try {
    await stuModel.findByIdAndDelete(req.params.id)
    res.status(200).send("Data deleted successfully")
  } catch (error) {
    res.status(500).send(error.message)
  }
})

/* ---------------- UPDATE ---------------- */
app.put("/update/:id", async (req, res) => {
  try {
    const updated = await stuModel.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    )

    if (!updated) {
      return res.status(404).send("Student not found")
    }

    res.status(200).send("Data updated successfully")
  } catch (error) {
    res.status(500).send(error.message)
  }
})

// PORT
app.listen(4000, () => {
  console.log("Server running on http://localhost:4000")
})
