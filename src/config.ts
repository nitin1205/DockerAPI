const config = {
  env: process.env.NODE_ENV || "development",
  port: parseInt(process.env.PORT || "1337"),
  debug: process.env.APP_DEBUG === "true",
  appSecret: process.env.APP_SECRET || "",
};

export default config;
