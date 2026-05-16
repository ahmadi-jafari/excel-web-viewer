const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");
const xlsx = require("xlsx");
const fs = require("fs");

// تنظیمات Multer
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

// صفحه اصلی
router.get("/", (req, res) => {
  res.render("index", { sheetData: null, sheets: null, filename: null, error: null });
});

// GET /upload برای جلوگیری از ارور
router.get("/upload", (req, res) => {
  res.redirect("/");
});

// POST /upload
router.post("/upload", upload.single("excelFile"), (req, res) => {
  if (!req.file) {
    return res.render("index", { sheetData: null, sheets: null, filename: null, error: "لطفا یک فایل Excel انتخاب کنید" });
  }

  try {
    const workbook = xlsx.readFile(req.file.path);
    const sheetNames = workbook.SheetNames;

    const sheetsData = {};
    sheetNames.forEach(sheet => {
      sheetsData[sheet] = xlsx.utils.sheet_to_json(workbook.Sheets[sheet], { header: 1 });
    });

    res.render("index", { sheetData: sheetsData, sheets: sheetNames, filename: req.file.originalname, error: null });
  } catch (err) {
    console.error(err);
    res.render("index", { sheetData: null, sheets: null, filename: null, error: "خطا در خواندن فایل Excel" });
  }
});

module.exports = router;
