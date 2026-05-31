import mongoose from 'mongoose';
import Contact from '../models/Contact.js';
import sendNotification from '../utils/sendNotification.js';

export const createContact = async (req, res, next) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({
        success: false,
        message: 'MongoDB Atlas is not connected. Add MONGO_URI in backend/.env to store contact requests.'
      });
    }

    const { name, email, message } = req.body;
    const contact = await Contact.create({ name, email, message });
    await sendNotification(contact);
    res.status(201).json({ success: true, message: 'Contact request stored successfully' });
  } catch (error) {
    next(error);
  }
};
