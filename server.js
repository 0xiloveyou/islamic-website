const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');

const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public'))); // Fixed this line

// Paths
const POSTS_DIR = path.join(__dirname, 'posts');
const POSTS_PATH = path.join(POSTS_DIR, 'duas.json');

// Ensure file exists
if (!fs.existsSync(POSTS_DIR)) fs.mkdirSync(POSTS_DIR);
if (!fs.existsSync(POSTS_PATH)) {
  fs.writeFileSync(POSTS_PATH, JSON.stringify({}, null, 2));
}

// Utility: Load & Save
function loadPosts() {
  try {
    const data = fs.readFileSync(POSTS_PATH, 'utf-8');
    return JSON.parse(data || '{}');
  } catch {
    return {};
  }
}

function savePosts(posts) {
  fs.writeFileSync(POSTS_PATH, JSON.stringify(posts, null, 2));
}

// Route: Get All Posts
app.get('/posts', (req, res) => {
  const posts = loadPosts();
  res.json(posts);
});

// Route: Add New Dua
app.post('/posts', (req, res) => {
  const {
    category,
    arabic,
    reference,
    fullReference,
    ratingEmoji,
    multipleTafsir,
    shaneNuzul,
    customNote,
    wordByWord,
    keywords
  } = req.body;

  if (!category || !arabic) {
    return res.status(400).json({ error: 'Missing required fields (category, arabic).' });
  }

  const posts = loadPosts();
  if (!posts[category]) posts[category] = [];

  const newDua = {
    id: category + "-" + Date.now(),
    arabic,
    reference: reference || "",
    fullReference: fullReference || "",
    ratingEmoji: ratingEmoji || "",
    multipleTafsir: multipleTafsir || {},
    shaneNuzul: shaneNuzul || "",
    customNote: customNote || "",
    wordByWord: wordByWord || {},
    keywords: keywords || []
  };

  posts[category].push(newDua);
  savePosts(posts);

  res.json({ success: true, dua: newDua });
});

// Start the server3
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
  console.log(`📖 Editor: http://localhost:${PORT}/editor.html`);
  console.log(`🕌 Dua Viewer: http://localhost:${PORT}/quranic-dua.html`);
});