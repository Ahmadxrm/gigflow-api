// Controller functions for provider routes
const Provider = require('../models/Provider');

// Create a new provider
// - Prevent duplicate email (409)
// - Validate required fields
const createProvider = async (req, res, next) => {
  try {
    const { fullName, email, phoneNumber, skillCategory, gender, address } = req.body;

    // Basic validation
    if (!fullName || !email || !phoneNumber) {
      return res.status(400).json({ message: 'fullName, email and phoneNumber are required.' });
    }

    // Check for duplicate email
    const existing = await Provider.findOne({ email: email.toLowerCase() });
    if (existing) {
      return res.status(409).json({ message: 'Profile already exists with this email.' });
    }

    const provider = new Provider({ fullName, email, phoneNumber, skillCategory, gender, address });
    const saved = await provider.save();
    return res.status(201).json(saved);
  } catch (error) {
    next(error);
  }
};

// Get all providers, optionally filter by skill with ?skill=Plumbing
const getProviders = async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.skill) {
      filter.skillCategory = req.query.skill;
    }
    const providers = await Provider.find(filter);
    return res.status(200).json(providers);
  } catch (error) {
    next(error);
  }
};

// Get provider by ID
const getProviderById = async (req, res, next) => {
  try {
    const provider = await Provider.findById(req.params.id);
    if (!provider) {
      return res.status(404).json({ message: 'Provider not found.' });
    }
    return res.status(200).json(provider);
  } catch (error) {
    next(error);
  }
};

// Update provider by ID (partial updates allowed)
const updateProvider = async (req, res, next) => {
  try {
    const updates = { ...req.body };

    // If email is being updated, ensure it's not a duplicate
    if (updates.email) {
      const existing = await Provider.findOne({ email: updates.email.toLowerCase(), _id: { $ne: req.params.id } });
      if (existing) {
        return res.status(409).json({ message: 'Profile already exists with this email.' });
      }
      updates.email = updates.email.toLowerCase();
    }

    const provider = await Provider.findByIdAndUpdate(req.params.id, updates, { new: true, runValidators: true });
    if (!provider) {
      return res.status(404).json({ message: 'Provider not found.' });
    }
    return res.status(200).json(provider);
  } catch (error) {
    next(error);
  }
};

// Delete provider by ID
const deleteProvider = async (req, res, next) => {
  try {
    const provider = await Provider.findByIdAndDelete(req.params.id);
    if (!provider) {
      return res.status(404).json({ message: 'Provider not found.' });
    }
    return res.status(200).json({ message: 'Provider deleted successfully.' });
  } catch (error) {
    next(error);
  }
};

// Custom verify route: set isVerified = true
const verifyProvider = async (req, res, next) => {
  try {
    const provider = await Provider.findByIdAndUpdate(req.params.id, { isVerified: true }, { new: true });
    if (!provider) {
      return res.status(404).json({ message: 'Provider not found.' });
    }
    return res.status(200).json(provider);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createProvider,
  getProviders,
  getProviderById,
  updateProvider,
  deleteProvider,
  verifyProvider
};
