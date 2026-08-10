const dotenv = require("dotenv");
const envFile =
  process.env.NODE_ENV === "production"
    ? ".env.production"
    : ".env.development";
dotenv.config({ path: envFile });

const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();

var corsOptions = {
  origin: "http://localhost:8081",
};

app.use(cors(corsOptions));

// 1) EL WEBHOOK VA PRIMERO, con body crudo (raw), ANTES de bodyParser.json()
app.post(
  "/api/pago/webhook",
  express.raw({ type: "application/json" }),
  require("./app/controllers/pago.controller.js").webhook,
);

// 2) AHORA SÍ, bodyParser.json() para el resto de rutas
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

const db = require("./app/models");
db.sequelize.sync();

app.get("/", (req, res) => {
  res.json({
    message: "UMG Web Application",
    ambiente: process.env.NODE_ENV || "development",
  });
});

require("./app/routes/cliente.route")(app);
require("./app/routes/auth.route")(app);
require("./app/routes/pago.route")(app); // crear-sesion usa bodyParser.json() normal

const PORT = process.env.PORT || 8081;
app.listen(PORT, () => {
  console.log(
    `Server is running on port ${PORT} [ambiente: ${process.env.NODE_ENV || "development"}].`,
  );
});
