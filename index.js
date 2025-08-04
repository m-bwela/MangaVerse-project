import express from "express";
import bodyParser from "body-parser";
import axios from "axios";

const app = express();
const port = 3000;

app.set("view engine", "ejs");
app.use(express.static("public"));
app.use(bodyParser.urlencoded({ extended: true }));

app.get("/", async (req, res) => {
    const response = await axios.get("https://api.jikan.moe/v4/top/manga");
    const result = response.data.data;
    res.render("index.ejs", { data: result });
});

app.get("/search", async (req, res) => {
    try {
        const query = req.query.search;
        const response = await axios.get("https://api.jikan.moe/v4/manga?q=" + query);
        const result = response.data.data;
        console.log(result);
        res.render("index.ejs", { search: result, query });
    } catch (error) {
        console.error("unable to retrieve manga information:", error.message);
        res.render("index.ejs", { query: req.query.search });
    }
});

app.get("/random", async (req, res) => {
    const response = await axios.get("https://api.jikan.moe/v4/random/manga");
    const result = response.data.data;
    console.log(result);
    res.render("random.ejs", { random: result });
});

app.get("/manga/:id", async (req, res) => {
    const id = req.params.id;
    const response = await axios.get("https://api.jikan.moe/v4/manga/" + id);
    const result = response.data.data;
    res.render("manga.ejs", { manga: result, id: id });
})

app.listen(port, () => {
    console.log(`Server running on port ${port}.`);
})