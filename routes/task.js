routerT = require("express").Router(); const Task = require("../models/Task"); const authT = require("../middleware/auth");

routerT.post("/", authT, async (req, res) => { const task = new Task(req.body); await task.save(); res.json(task); });
routerT.put("/:id", authT, async (req, res) => { const task = await Task.findByIdAndUpdate( req.params.id, { status: req.body.status }, { new: true } ); res.json(task); });

module.exports = routerT;