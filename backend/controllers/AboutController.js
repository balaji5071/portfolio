const About = require('../models/About');

// Return the single About document (or defaults)
exports.getAbout = async (req, res) => {
  try {
    let about = await About.findOne();
    if (!about) {
      about = new About();
      await about.save();
    }
    res.json(about);
  } catch (err) {
    console.error('Get About error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

// Update or create the single About document (protected)
exports.updateAbout = async (req, res) => {
  try {
    const updates = req.body || {};
    let about = await About.findOne();
    if (!about) {
      about = new About(updates);
    } else {
      Object.assign(about, updates);
    }
    await about.save();
    res.json(about);
  } catch (err) {
    console.error('Update About error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};   
