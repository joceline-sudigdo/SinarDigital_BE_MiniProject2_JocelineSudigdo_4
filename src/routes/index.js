const express = require('express');
const router = express.Router();
const propertyRoutes = require('./propertyRoutes.js');
const categoryRoutes = require('./categoryRoutes.js');

router.use('/properties', propertyRoutes);
router.use('/categories', categoryRoutes);

router.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Property Management API',
    version: '1.0.0',
    endpoints: {
      properties: '/api/properties',
      categories: '/api/categories'
    }
  });
});

module.exports = router;