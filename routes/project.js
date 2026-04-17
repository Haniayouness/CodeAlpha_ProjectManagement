const routerP = require("express").Router(); const Project = require("../models/Project"); const auth = require("../middleware/auth");

routerP.post("/", auth, async (req, res) => { const project = new Project({ name: req.body.name, description: req.body.description, members: [req.user.id] }); await project.save(); res.json(project); });

routerP.get("/", auth, async (req, res) => { const projects = await Project.find({ members: req.user.id }); res.json(projects); });

module.exports = routerP;