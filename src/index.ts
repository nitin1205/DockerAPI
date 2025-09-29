import "module-alias/register";

import { createServer } from "./server";

console.log("Starting application...");

process.on("uncaughtException", (error) => {
  console.error("Uncaught Exception:", error);
  process.exit(1);
});

process.on("unhandledRejection", (reason, promise) => {
  console.error("Unhandled Rejection at:", promise, "reason:", reason);
  process.exit(1);
});

try {
  console.log("Creating server...");
  const server = createServer();

  console.log(`Config port: 1337`);

  server.listen(1337, () => {
    console.log(`🚀 API running on http://localhost:1337`);
    console.log("Server started successfully");
  });

  console.log("Listen command executed");
} catch (error) {
  console.error("Error starting server:", error);
  process.exit(1);
}
