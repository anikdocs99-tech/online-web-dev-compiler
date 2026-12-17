import express, {} from "express";
const app = express();
app.get("/", (req, res) => {
    return res.status(200).send("ok");
});
app.listen(4000, () => {
    console.log("https://localhost:4000");
});
//# sourceMappingURL=index.js.map