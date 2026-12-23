const express=require('express');
const router = express.Router();
router.use(express.json());
router.use(express.urlencoded({ extended: true }));

//Write missing code here
// ---------- In-memory "database" ----------
let posts = [
  {
    id: 1,
    title: "Backwaters of Kerala: A Houseboat Diary",
    content: "Drifting through Alleppey's canals at sunrise, with fresh appam and stew on board.",
    author: "Anita",
    destination: "Kerala, India",
    tags: ["backwaters", "houseboat", "india"],
  
  },
  {
    id: 2,
    title: "Three Days in Kyoto",
    content: "Temples, matcha and quiet streets in Gion. Here is how to plan a short trip.",
    author: "Ravi",
    destination: "Kyoto, Japan",
    tags: ["japan", "temples", "citytrip"],
    
  },
];


// ---------- Routes ----------

// GET all posts, with search via query parameters

//   GET /api/posts?tag=japan&author=ravi
router.get("/api/posts", (req, res) => {
  const { tag, author } = req.query;

  let result = posts;

  if (tag) {
    result = result.filter(p =>
      p.tags.some(t => t.toLowerCase() === tag.toLowerCase())
    );
  }

  if (author) {
    result = result.filter(p =>
      p.author.toLowerCase() === author.toLowerCase()
    );
  }

  res.json(result);
});    

router.get("/api/posts", (req, res) => res.json(posts));

// GET one post
router.get("/api/posts/:id", (req, res) => {
  const post = posts.find(p => p.id === +req.params.id);
  if (!post) return res.status(404).json({ error: "Not found" });
  res.json(post);
});


// POST create a post
router.post("/api/posts", (req, res) => {
  const post = { id: posts.length + 1, ...req.body };
  posts.push(post);
  res.status(201).json(post);
});

// // PUT update a post
router.put("/api/posts/:id", (req, res) => {
  const post = posts.find(p => p.id === +req.params.id);
  if (!post) return res.status(404).json({ error: "Not found" });
  Object.assign(post, req.body);
  res.json(post);
});

// // DELETE a post
router.delete("/api/posts/:id", (req, res) => {
  posts = posts.filter(p => p.id !== +req.params.id);
  res.json({ message: "Deleted" });
});

module.exports = router;   
