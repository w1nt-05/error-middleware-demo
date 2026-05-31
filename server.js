const express = require("express");
const app = express();

const routes = require("./routes");
const errorMiddleware = require("./middleware/errorMiddleware");

app.use(express.json());

// Routes
app.use("/", routes);

// 404 handler (unknown routes)
app.use((req, res, next) => {
  const error = new Error("Route not found");
  error.status = 404;
  next(error);
});

// Error middleware (must be last)
app.use(errorMiddleware);

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});