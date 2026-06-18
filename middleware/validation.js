const validateRegistration = (req, res, next) => {
  const { name, email, password } = req.body;
  
  if (!name || !email || !password) {
    return res.status(400).json({ error: 'Name, email, and password are required' });
  }
  
  const emailRegex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,})+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ error: 'Please enter a valid email address' });
  }
  
  if (password.length < 6) {
    return res.status(400).json({ error: 'Password must be at least 6 characters long' });
  }
  
  next();
};

const validateLogin = (req, res, next) => {
  const { email, password } = req.body;
  
  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required' });
  }
  
  const emailRegex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,})+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ error: 'Please enter a valid email address' });
  }
  
  next();
};

const validateTask = (req, res, next) => {
  const { title, status, priority } = req.body;
  
  if (!title || title.trim() === '') {
    return res.status(400).json({ error: 'Task title is required' });
  }
  
  if (status && !['pending', 'completed'].includes(status)) {
    return res.status(400).json({ error: 'Status must be either pending or completed' });
  }
  
  if (priority && !['low', 'medium', 'high'].includes(priority)) {
    return res.status(400).json({ error: 'Priority must be either low, medium, or high' });
  }
  
  next();
};

const validateTaskUpdate = (req, res, next) => {
  const { status, priority } = req.body;
  
  if (status && !['pending', 'completed'].includes(status)) {
    return res.status(400).json({ error: 'Status must be either pending or completed' });
  }
  
  if (priority && !['low', 'medium', 'high'].includes(priority)) {
    return res.status(400).json({ error: 'Priority must be either low, medium, or high' });
  }
  
  next();
};

module.exports = {
  validateRegistration,
  validateLogin,
  validateTask,
  validateTaskUpdate
};
