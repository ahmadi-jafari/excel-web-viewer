const express = require("express");
const path = require("path");
const expressLayouts = require("express-ejs-layouts");

const indexRouter = require("./routes/index");

const app = express();
const PORT = process.env.PORT || 3000;

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(expressLayouts);
app.set("layout", "layout");

app.use(express.static(path.join(__dirname, "public")));

app.use("/", indexRouter);

let loadedDocuments = [];

app.use((req, res, next) => {
  res.locals.loadedDocuments = loadedDocuments;
  next();
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
