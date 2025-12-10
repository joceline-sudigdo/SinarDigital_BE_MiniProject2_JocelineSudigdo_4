const validateProperty = (req, res, next) => {
  const { title, description, price, address, city, bedrooms, bathrooms, area, categoryId } = req.body;
  const errors = [];

  if (!title || title.trim().length === 0) {
    errors.push('Title is required');
  }

  if (!description || description.trim().length === 0) {
    errors.push('Description is required');
  }

  if (!price || isNaN(price) || parseFloat(price) <= 0) {
    errors.push('Valid price is required');
  }

  if (!address || address.trim().length === 0) {
    errors.push('Address is required');
  }

  if (!city || city.trim().length === 0) {
    errors.push('City is required');
  }

  if (!bedrooms || isNaN(bedrooms) || parseInt(bedrooms) < 0) {
    errors.push('Valid bedrooms count is required');
  }

  if (!bathrooms || isNaN(bathrooms) || parseInt(bathrooms) < 0) {
    errors.push('Valid bathrooms count is required');
  }

  if (!area || isNaN(area) || parseFloat(area) <= 0) {
    errors.push('Valid area is required');
  }

  if (!categoryId || isNaN(categoryId)) {
    errors.push('Valid category ID is required');
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors
    });
  }

  next();
};

const validateCategory = (req, res, next) => {
  const { name } = req.body;
  const errors = [];

  if (!name || name.trim().length === 0) {
    errors.push('Category name is required');
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors
    });
  }

  next();
};

module.exports = {
  validateProperty,
  validateCategory
};