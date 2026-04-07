const Task = require("../models/Task");

exports.getTasks = async (req, res) => {
  const tasks = await Task.find({ userId: req.user });
  res.json(tasks);
};

exports.createTask = async (req, res) => {
  // console.log("BODY:", req.body);
  const { title, dueDate } = req.body;

  const task = await Task.create({
    title,
    dueDate: dueDate ? new Date(dueDate) : null,  // ✅ FIX
    userId: req.user
  });

  res.json(task);
};

exports.updateTask = async (req, res) => {
  const { title, dueDate, status } = req.body;

  const updatedData = {
    title,
    status
  };

  // ✅ FIX DATE PROPERLY
  if (dueDate !== undefined) {
    updatedData.dueDate = dueDate ? new Date(dueDate) : null;
  }

  const task = await Task.findByIdAndUpdate(
    req.params.id,
    updatedData,
    { new: true }
  );

  res.json(task);
};

exports.deleteTask = async (req, res) => {
  await Task.findByIdAndDelete(req.params.id);
  res.json({ msg: "Deleted" });
};