import jwt from 'jsonwebtoken'

export const jwtAuth = (req, res, next) => {
  try {
    const auth = req.headers.authorization || ''
    const parts = auth.split(' ')
    if (parts.length === 2 && parts[0] === 'Bearer') {
      const token = parts[1]
      const payload = jwt.verify(token, process.env.JWT_SECRET)
      req.userId = payload.sub
      req.userRole = payload.role
      req.userEmail = payload.email
    }
    next()
  } catch (error) {
    return res.status(401).json({ success: false, message: 'Not authorized' })
  }
}