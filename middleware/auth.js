const jwt = require('jsonwebtoken');

exports.adminOnly = (req, res, next) => {
  const token = req.cookies?.admin;

  if (!token) {
    return res.redirect('/auth/login');
  }

  try {
    const verified = jwt.verify(token, process.env.JWT_SECRET);
    req.admin = verified;
    return next();
  } catch (err) {
    res.clearCookie('admin', { httpOnly: true });
    return res.redirect('/auth/login');
  }
};
