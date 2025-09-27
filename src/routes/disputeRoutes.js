// Filename: routes/disputeRoutes.js
const express = require('express');
const router = express.Router();

// This import must match the export from the controller
const {
  reportTransaction,
  getDisputes,
  resolveDispute,
} = require('../controllers/disputeController');

// Now you can use them as handlers
router.route('/disputes').get(getDisputes);
router.route('/disputes/:id/resolve').post(resolveDispute);

module.exports = router;