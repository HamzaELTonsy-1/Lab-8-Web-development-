const express = require("express");
const app = express();

// Middleware to parse JSON request bodies
app.use(express.json());

// In-memory storage using JavaScript arrays and objects
let posts = [];
let nextPostId = 1;
let nextCommentId = 1;

// GET /posts - Read all posts
app.get("/posts", (req, res) => {
    res.json(posts);
});

// POST /posts - Create a new post
app.post("/posts", (req, res) => {
    const post = {
        id: nextPostId++,
        title: req.body.title,
        content: req.body.content,
        comments: []
    };

    if (!post.title || !post.content) {
        return res.status(400).json({ message: "Title and content are required" });
    }

    posts.push(post);
    res.status(201).json(post);
});

// PUT /posts/:id - Edit an existing post
app.put("/posts/:id", (req, res) => {
    const postId = Number(req.params.id);
    const post = posts.find((p) => p.id === postId);

    if (!post) {
        return res.status(404).json({ message: "Post not found" });
    }

    if (req.body.title !== undefined) {
        post.title = req.body.title;
    }

    if (req.body.content !== undefined) {
        post.content = req.body.content;
    }

    res.json(post);
});

// DELETE /posts/:id - Delete a post
app.delete("/posts/:id", (req, res) => {
    const postId = Number(req.params.id);
    const postIndex = posts.findIndex((p) => p.id === postId);

    if (postIndex === -1) {
        return res.status(404).json({ message: "Post not found" });
    }

    posts.splice(postIndex, 1);
    res.json({ message: "Post deleted successfully" });
});

// POST /posts/:id/comments - Add a comment to a post
app.post("/posts/:id/comments", (req, res) => {
    const postId = Number(req.params.id);
    const post = posts.find((p) => p.id === postId);

    if (!post) {
        return res.status(404).json({ message: "Post not found" });
    }

    if (!req.body.content) {
        return res.status(400).json({ message: "Comment content is required" });
    }

    const comment = {
        id: nextCommentId++,
        content: req.body.content
    };

    post.comments.push(comment);
    res.status(201).json(comment);
});

// GET /posts/:id/comments - Read comments of a post
app.get("/posts/:id/comments", (req, res) => {
    const postId = Number(req.params.id);
    const post = posts.find((p) => p.id === postId);

    if (!post) {
        return res.status(404).json({ message: "Post not found" });
    }

    res.json(post.comments);
});

// Start the server
app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});
