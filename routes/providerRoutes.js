// Express router for provider-related endpoints
const express = require('express');
const router = express.Router();
const {
  createProvider,
  getProviders,
  getProviderById,
  updateProvider,
  deleteProvider,
  verifyProvider
} = require('../controllers/providerController');

// Create
router.post('/', createProvider);

// Read all (with optional skill filtering)
router.get('/', getProviders);

// Read one
router.get('/:id', getProviderById);

// Update (partial)
router.patch('/:id', updateProvider);

// Custom verify route
router.patch('/:id/verify', verifyProvider);

// Delete
router.delete('/:id', deleteProvider);

module.exports = router;
