const express = require("express");
const adoptionRouter = require("./src/routes/adoption.router");
const swaggerUi = require("swagger-ui-express")
const swaggerJsdoc = require("swagger-jsdoc");

const app = express();

app.use(express.json());

const options = {
    definition: {
        openapi: "3.0.0",
        info: {
            title: "Adoption API",
            version: "1.0.0",
        },
    },
    apis: ["./src/routes/*.js"]
};

const specs = swaggerJsdoc(options);

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(specs));


app.use("/adoption", adoptionRouter);

app.get("/", (req, res) => {
    res.status(200).send("API its working correctly");
});

module.exports = app;