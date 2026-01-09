const { v4: uuidv4 } = require("uuid");

const birds = [];
const favorites = [];
const USER_ID = "demo-user";

exports.getBirds = (req, res) => {
  res.json(birds);
};

exports.addBird = (req, res) => {
  const { name, description } = req.body;

  if (!name || !description || !req.file) {
    return res.status(400).json({ error: "Missing data" });
  }

  const newBird = {
    id: uuidv4(),
    name,
    description,
    imageUrl: `http://localhost:3000/uploads/${req.file.filename}`,
    author: USER_ID
  };

  birds.push(newBird);

  res.status(201).json(newBird);
};

exports.addToFavorites = (req, res) => {
  const birdId = req.params.id;

  const birdExists = birds.find(b => b.id === birdId);
  if (!birdExists) {
    return res.status(404).json({ error: "Bird not found" });
  }

  favorites.push({
    id: uuidv4(),
    birdId,
    userId: USER_ID
  });

  res.json({ message: "Bird added to favorites" });
};

exports.getFavorites = (req, res) => {
  const userFavorites = favorites
    .filter(f => f.userId === USER_ID)
    .map(f => birds.find(b => b.id === f.birdId));

  res.json(userFavorites);
};
