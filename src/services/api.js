import express from "express";

export default function createApiRouter(io) {
  const router = express.Router();

  // In-memory database (temporary storage)
  const db = {
    activities: [],
    platform_updates: [],
    jobs: [],
    resources: [],
    forum_posts: [],
    chats: [],
    feedback: []
  };

  // ---------- GET ALL ----------
  router.get("/:type", (req, res) => {
    const { type } = req.params;

    if (!db[type]) return res.status(404).json([]);

    res.json(db[type]);
  });

  // ---------- CREATE ----------
  router.post("/:type", (req, res) => {
    const { type } = req.params;

    if (!db[type]) return res.status(404).json({});

    const item = {
      ...req.body,
      id: Date.now().toString(),
      created_at: new Date().toISOString()
    };

    db[type].unshift(item);

    io.emit(`${type}:update`, db[type]);

    res.status(201).json(item);
  });

  // ---------- UPDATE ----------
  router.put("/:type/:id", (req, res) => {
    const { type, id } = req.params;

    if (!db[type]) return res.status(404).json({});

    const index = db[type].findIndex(x => x.id === id);

    if (index === -1) return res.status(404).json({});

    db[type][index] = {
      ...db[type][index],
      ...req.body
    };

    io.emit(`${type}:update`, db[type]);

    res.json(db[type][index]);
  });

  // ---------- DELETE ----------
  router.delete("/:type/:id", (req, res) => {
    const { type, id } = req.params;

    if (!db[type]) return res.status(404).json({});

    db[type] = db[type].filter(x => x.id !== id);

    io.emit(`${type}:update`, db[type]);

    res.json({ success: true });
  });

  return router;
}