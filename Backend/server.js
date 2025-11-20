const express = require("express");
const fs = require("fs");
const { generateChartHTML } = require("./chartGenerator.js"); // <-- YES, here

const app = express();
app.get("/chart", (req, res) => {
    const html = generateChartHTML(
        array1,
        array2,
        "bar",
        "Sales Chart",
        "rgb(0, 255, 255)"
    );

    res.send(html);
});