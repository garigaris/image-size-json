const express = require("express");
const multer = require("multer");
const cors = require("cors");
const { PNG } = require("pngjs");

const app = express();
const upload = multer({ storage: multer.memoryStorage() });

const PORT = process.env.PORT || 3000;
const AUTHOR = "1155285";

app.use(cors());
app.use(express.static("public"));

app.get("/login", (req, res) => {
  res.json({ author: AUTHOR });
});

app.post("/size2json", upload.single("image"), (req, res) => {
  try {
    if (!req.file) {
      return res.json({ result: "invalid filetype" });
    }

    const isPngMime = req.file.mimetype === "image/png";
    const isPngMagic =
      req.file.buffer[0] === 0x89 &&
      req.file.buffer[1] === 0x50 &&
      req.file.buffer[2] === 0x4e &&
      req.file.buffer[3] === 0x47;

    if (!isPngMime || !isPngMagic) {
      return res.json({ result: "invalid filetype" });
    }

    const png = PNG.sync.read(req.file.buffer);

    res.json({
      width: png.width,
      height: png.height,
    });
  } catch (error) {
    res.json({ result: "invalid filetype" });
  }
});

app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`);
});
