import express from "express";

import routes from "./routes/index.js";
import requestLogger from "./middlewares/requestLogger.middleware.js"

import notFound from "./middlewares/notFound.middleware.js";
import errorHandler from "./middlewares/error.middleware.js";

const app = express();

// Built-in middleware
app.use(express.json());

// Global request logger
app.use(requestLogger);

// Application routes
app.use("/api/v1", routes);

// Handle unmatched routes
app.use(notFound);

// Centralized error handler
app.use(errorHandler);

export default app;
