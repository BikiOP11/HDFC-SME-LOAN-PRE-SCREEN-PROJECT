const User = require("../models/User")
const jwt = require("jsonwebtoken")

// Register
exports.register = async (req, res) => {
  try {
    const { username, email, password, role, branch } = req.body

    // Check if user already exists
    let user = await User.findOne({ $or: [{ email }, { username }] })
    if (user) {
      return res.status(400).json({ message: "User already exists" })
    }

    user = new User({
      username,
      email,
      password,
      role: role || "officer",
      branch,
    })

    await user.save()

    const payload = {
      userId: user._id,
      username: user.username,
      role: user.role,
    }

    const token = jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: "7d",
    })

    res.status(201).json({ token, user: { id: user._id, username: user.username, role: user.role } })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

// Login
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body

    const user = await User.findOne({ email })
    if (!user) {
      return res.status(400).json({ message: "Invalid credentials" })
    }

    const isPasswordCorrect = await user.comparePassword(password)
    if (!isPasswordCorrect) {
      return res.status(400).json({ message: "Invalid credentials" })
    }

    const payload = {
      userId: user._id,
      username: user.username,
      role: user.role,
    }

    const token = jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: "7d",
    })

    res.json({ token, user: { id: user._id, username: user.username, role: user.role } })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

// Get current user
exports.getCurrentUser = async (req, res) => {
  try {
    const user = await User.findById(req.user.userId).select("-password")
    res.json(user)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}
