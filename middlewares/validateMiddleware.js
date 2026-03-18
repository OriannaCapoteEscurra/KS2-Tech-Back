const { User } = require('../models');

const validateRegister = async (req, res, next) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ message: 'Name, email, and password are required.' });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ message: 'Invalid email format.' });
  }

  try {
    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      return res.status(400).json({ message: 'Email is already in use.' });
    }
    next();
  } catch (error) {
    res.status(500).json({ message: 'Database error', error: error.message });
  }
};

const validateHouse = (req, res, next) => {
  const { address, price } = req.body;
  
  if (!address || price === undefined || price === null) {
    return res.status(400).json({ message: 'Address and price are required.' });
  }
  
  if (isNaN(price)) {
    return res.status(400).json({ message: 'Price must be a valid number.' });
  }
  
  next();
};

module.exports = {
  validateRegister,
  validateHouse
};
