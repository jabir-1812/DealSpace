import express from "express";

const app = express();

const unusedVariable = "hello";

app.get("/", (req, res) => {
    console.log("Request received");
    res.send("Hello World world");
});

app.listen(5000, () => {
    console.log("Server running");
});