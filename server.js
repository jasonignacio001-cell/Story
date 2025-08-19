import express from "express";
const app = express();
const port = 3000;

app.use(express.urlencoded({ extended: true }));
app.set("view engine", "ejs");

const quotes = [
  "The best way to get started is to quit talking and begin doing.",
  "Don’t let yesterday take up too much of today.",
  "It’s not whether you get knocked down, it’s whether you get up.",
];

app.get("/", (req, res) => {
  res.render("index.ejs", { quotes });
});

app.post("/add", (req, res) => {
    const newssQuote = req.body.quote;
    if (newssQuote) {
    quotes.push(newQuote);
    }
    res.redirect("/");
});

app.get("/checkQuote", (req, res) => {
  const random = Math.floor(Math.random() * quotes.length);
  res.json({ quote: quotes[random] });
});

app.listen(port, () => console.log(`Server running at http://localhost:${port}`));
