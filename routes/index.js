const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");
const xlsx = require("xlsx");
const fs = require("fs");

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = "uploads/";
    if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir);
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});
const upload = multer({ storage });

const loadedDocuments = [];

router.get("/", (req, res) => {
  res.render("index", { 
    sheetData: null, 
    sheets: null, 
    filename: null, 
    error: null,
    loadedDocuments: loadedDocuments
  });
});

router.get("/upload", (req, res) => {
  res.redirect("/");
});

router.post("/upload", upload.single("excelFile"), (req, res) => {
  if (!req.file) {
    return res.render("index", { 
      sheetData: null, 
      sheets: null, 
      filename: null, 
      error: "Please select an Excel file to upload",
      loadedDocuments: loadedDocuments
    });
  }

  try {
    const workbook = xlsx.readFile(req.file.path);
    const sheetNames = workbook.SheetNames;

    const sheetsData = {};
    sheetNames.forEach(sheet => {
      sheetsData[sheet] = xlsx.utils.sheet_to_json(workbook.Sheets[sheet], { header: 1 });
    });

    loadedDocuments.push({
      filename: req.file.originalname,
      path: req.file.path,
      uploadedAt: new Date()
    });

    res.render("index", { 
      sheetData: sheetsData, 
      sheets: sheetNames, 
      filename: req.file.originalname, 
      error: null,
      loadedDocuments: loadedDocuments
    });
  } catch (err) {
    console.error(err);
    res.render("index", { 
      sheetData: null, 
      sheets: null, 
      filename: null, 
      error: "Error reading Excel file. Please make sure it is a valid Excel file.",
      loadedDocuments: loadedDocuments
    });
  }
});

module.exports = router;
