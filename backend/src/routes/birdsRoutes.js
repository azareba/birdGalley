const express = require("express");
const multer = require("multer");
const {
  getBirds,
  addBird,
  addToFavorites,
  getFavorites
} = require("../controllers/birdsController");

const router = express.Router();

const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  }
});

const upload = multer({ storage });

router.get("/", getBirds);
router.post("/", upload.single("image"), addBird);
router.post("/favorites/:id", addToFavorites);
router.get("/favorites", getFavorites);

module.exports = router;
