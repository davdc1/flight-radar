var express = require('express');
var router = express.Router();
var apiController = require('../controllers/apiController');

router.post('/api/test', (req, res, next) => apiController.test({ req, res, next }));
router.post('/api/getAircraftsInRange', (req, res, next) => apiController.getAircraftsInRange({ req, res, next }));
router.post('/api/getAircraftData', (req, res, next) => apiController.getAircraftData({ req, res, next }));
router.post('/api/getTrack', (req, res, next) => apiController.getTrack({ req, res, next }));
// router.post('/api/getAircraftHistory', (req, res, next) => apiController.getAircraftHistory({ req, res, next }));

module.exports = router;
