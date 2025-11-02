import express from "express";
import axios from "axios";

const app = express();
const port = 3000;
const API_URL = "https://shadify.yurace.pro/api/anagram/generator";

app.use(express.static("public"));

app.get("/", (req,res) => {
    res.render("index.ejs");
})

app.get("/newgame", async(req, res) => {
    try {
        const response = await axios.get(API_URL);
        res.json(response.data);
    } catch (error){
        res.status(500).json({error: 'API fetch failed'});
    }
})

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
})