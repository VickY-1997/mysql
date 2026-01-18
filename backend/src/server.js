import express from 'express'
import "dotenv/config"
import db from './config/db.js'
import usersRoute from './routes/userRoutes.js'

const app = express()
const PORT = process.env.PORT || 1997

app.use(express.json());

app.use('/api', usersRoute)

app.get("/test-db", (req, res) => {
  db.query("SELECT 1", (err) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json({ message: "Database connected successfully" });
  });
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`)
})