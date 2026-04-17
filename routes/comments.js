const routerC = require("express").Router(); const Comment = require("../models/Comment"); const authC = require("../middleware/auth");

routerC.post("/", authC, async (req, res) => { const comment = new Comment({ text: req.body.text, user: req.user.id, task: req.body.taskId }); await comment.save(); res.json(comment); });

module.exports = routerC;