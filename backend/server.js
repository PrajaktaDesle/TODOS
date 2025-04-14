const express = require("express");
// const bodyParser = require('body-parser');
const apiRoutes = require("./routes/apiRoutes");
const cors = require("cors");
const app = express();
const port = 5000;

app.use(cors());

// Middleware
app.use(express.json());

app.use("/api", apiRoutes);

// Start server
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
