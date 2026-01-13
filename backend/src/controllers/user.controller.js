const User = require("../models/User");

exports.getProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.userId).select("-password");
    if (!user)
      return res.status(404).json({ message: "User not found" });

    res.json(user);
  } catch (err) {
    next(err);
  }
};

exports.updateProfile = async (req, res, next) => {
  try {
    const { name, mobile } = req.body;

    if (!name && !mobile) {
      return res
        .status(400)
        .json({ message: "Nothing to update" });
    }

    if (mobile) {
      const exists = await User.findOne({
        mobile,
        _id: { $ne: req.userId }
      });
      if (exists)
        return res.status(409).json({ message: "Mobile already in use" });
    }

    const updated = await User.findByIdAndUpdate(
      req.userId,
      { name, mobile },
      { new: true, runValidators: true }
    ).select("-password");

    if (!updated)
      return res.status(404).json({ message: "User not found" });

    res.json(updated);
  } catch (err) {
    next(err);
  }
};
