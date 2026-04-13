const express = require('express');
const router = express.Router();
const { getLeads, getLeadById, updateLead, exportLeadsCSV } = require('../controllers/leadsController');
const { protect } = require('../middleware/authMiddleware');

router.use(protect);

router.get('/', getLeads);
router.get('/export/csv', exportLeadsCSV);
router.get('/:id', getLeadById);
router.patch('/:id', updateLead);

module.exports = router;
