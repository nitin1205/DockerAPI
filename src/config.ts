const config = {
  env: process.env.NODE_ENV || "development",
  port: parseInt(process.env.PORT || "1337"),
  debug: process.env.APP_DEBUG === "true",
  LogLevel: process.env.LOG_LEVEL || "info",
  defaultPageSize: parseInt(process.env.DEFAULT_PAGE_SIZE || "5"),
  appSecret: process.env.APP_SECRET || "",
  issuerBaseUrl: process.env.ISSUER_BASE_URL || "",
  audience: process.env.audience || "",
};

export default config;
