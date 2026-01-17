import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import User from '../models/User.js'

export const register = async (req, res) => {
  try {
    const { name, email, password } = req.body
    if (!name || !email || !password) {
      return res.status(400).json({ success: false, message: 'Missing fields' })
    }
    const existing = await User.findOne({ email })
    if (existing) {
      return res.status(409).json({ success: false, message: 'Email already registered' })
    }
    const hash = await bcrypt.hash(password, 10)
    const id = new Date().getTime().toString()
    const adminList = (process.env.ADMIN_EMAILS || '').split(',').map(s => s.trim()).filter(Boolean)
    const role = adminList.includes(email) ? 'admin' : 'user'
    const user = await User.create({ _id: id, name, email, image: '', password: hash, role })
    const payload = { role: user.role, email: user.email }
    const token = jwt.sign(payload, process.env.JWT_SECRET, { subject: user._id })
    return res.json({ success: true, token, user: { _id: user._id, name: user.name, email: user.email, image: user.image || '', role: user.role } })
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message })
  }
}

export const login = async (req, res) => {
  try {
    const { email, password } = req.body
    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Missing fields' })
    }
    const envEmail = (process.env.DEFAULT_ADMIN_EMAIL || '').trim()
    const envPass = (process.env.DEFAULT_ADMIN_PASSWORD || '').trim()
    if (envEmail && envPass && email === envEmail && password === envPass) {
      const payload = { role: 'admin', email }
      const token = jwt.sign(payload, process.env.JWT_SECRET, { subject: 'admin_env' })
      return res.json({ success: true, token, user: { _id: 'admin_env', name: 'Admin', email, role: 'admin' } })
    }
    const user = await User.findOne({ email })
    if (!user || !user.password) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' })
    }
    const ok = await bcrypt.compare(password, user.password)
    if (!ok) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' })
    }
    const payload = { role: user.role, email: user.email }
    const token = jwt.sign(payload, process.env.JWT_SECRET, { subject: user._id })
    return res.json({ success: true, token, user: { _id: user._id, name: user.name, email: user.email, image: user.image || '', role: user.role } })
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message })
  }
}