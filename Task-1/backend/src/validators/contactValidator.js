const emailPattern = /^\S+@\S+\.\S+$/;

const validateContact = (req, res, next) => {
  const { name = '', email = '', message = '' } = req.body;
  const errors = [];

  if (name.trim().length < 2) errors.push('Name must be at least 2 characters');
  if (!emailPattern.test(email.trim())) errors.push('Email must be valid');
  if (message.trim().length < 10) errors.push('Message must be at least 10 characters');

  if (errors.length) {
    return res.status(400).json({ success: false, message: errors.join(', ') });
  }

  req.body = {
    name: name.trim(),
    email: email.trim().toLowerCase(),
    message: message.trim()
  };
  next();
};

export default validateContact;
