const express = require('express');
const router = express.Router();
const propertyController = require('../controllers/propertyController');
const { uploadSingle, uploadMultiple, handleUploadError } = require('../middlewares/upload');
const { validateProperty } = require('../middlewares/validator');

router.get('/', propertyController.getAllProperties);
router.get('/:id', propertyController.getPropertyById);
router.post('/', uploadSingle, handleUploadError, validateProperty, propertyController.createProperty);
router.put('/:id', uploadSingle, handleUploadError, validateProperty, propertyController.updateProperty);
router.delete('/:id', propertyController.deleteProperty);

router.post('/:id/images', uploadMultiple, handleUploadError, propertyController.addPropertyImages);
router.delete('/images/:imageId', propertyController.deletePropertyImage);

module.exports = router;