const prisma = require('../utils/prismaClient');
const { successResponse, errorResponse } = require('../utils/response');
const { deleteFile, getPaginationMeta } = require('../utils/helpers');
const path = require('path');

const getAllProperties = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;
    const status = req.query.status;
    const categoryId = req.query.categoryId;

    const where = {};
    if (status) where.status = status;
    if (categoryId) where.categoryId = parseInt(categoryId);

    const [properties, total] = await Promise.all([
      prisma.property.findMany({
        where,
        include: {
          category: true,
          images: true
        },
        orderBy: { createdAt: 'desc' },
        skip,
        take: limit
      }),
      prisma.property.count({ where })
    ]);

    const pagination = getPaginationMeta(page, limit, total);

    successResponse(res, { properties, pagination }, 'Properties fetched successfully');
  } catch (error) {
    errorResponse(res, error.message);
  }
};

// Get single property by ID
const getPropertyById = async (req, res) => {
  try {
    const { id } = req.params;

    const property = await prisma.property.findUnique({
      where: { id: parseInt(id) },
      include: {
        category: true,
        images: true
      }
    });

    if (!property) {
      return errorResponse(res, 'Property not found', 404);
    }

    successResponse(res, property, 'Property fetched successfully');
  } catch (error) {
    errorResponse(res, error.message);
  }
};

const createProperty = async (req, res) => {
  try {
    const { title, description, price, address, city, bedrooms, bathrooms, area, status, categoryId } = req.body;
    
    const mainImage = req.file ? req.file.path : null;

    const property = await prisma.property.create({
      data: {
        title,
        description,
        price: parseFloat(price),
        address,
        city,
        bedrooms: parseInt(bedrooms),
        bathrooms: parseInt(bathrooms),
        area: parseFloat(area),
        status: status || 'AVAILABLE',
        categoryId: parseInt(categoryId),
        mainImage
      },
      include: {
        category: true
      }
    });

    successResponse(res, property, 'Property created successfully', 201);
  } catch (error) {
    if (req.file) {
      deleteFile(req.file.path);
    }
    errorResponse(res, error.message);
  }
};

const updateProperty = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, price, address, city, bedrooms, bathrooms, area, status, categoryId } = req.body;

    const existingProperty = await prisma.property.findUnique({
      where: { id: parseInt(id) }
    });

    if (!existingProperty) {
      if (req.file) deleteFile(req.file.path);
      return errorResponse(res, 'Property not found', 404);
    }

    const updateData = {
      title,
      description,
      price: parseFloat(price),
      address,
      city,
      bedrooms: parseInt(bedrooms),
      bathrooms: parseInt(bathrooms),
      area: parseFloat(area),
      status,
      categoryId: parseInt(categoryId)
    };

    if (req.file) {
      if (existingProperty.mainImage) {
        deleteFile(existingProperty.mainImage);
      }
      updateData.mainImage = req.file.path;
    }

    const property = await prisma.property.update({
      where: { id: parseInt(id) },
      data: updateData,
      include: {
        category: true,
        images: true
      }
    });

    successResponse(res, property, 'Property updated successfully');
  } catch (error) {
    if (req.file) deleteFile(req.file.path);
    errorResponse(res, error.message);
  }
};

const deleteProperty = async (req, res) => {
  try {
    const { id } = req.params;

    const property = await prisma.property.findUnique({
      where: { id: parseInt(id) },
      include: { images: true }
    });

    if (!property) {
      return errorResponse(res, 'Property not found', 404);
    }

    if (property.mainImage) {
      deleteFile(property.mainImage);
    }

    property.images.forEach(img => {
      deleteFile(img.imagePath);
    });

    await prisma.property.delete({
      where: { id: parseInt(id) }
    });

    successResponse(res, null, 'Property deleted successfully');
  } catch (error) {
    errorResponse(res, error.message);
  }
};

const addPropertyImages = async (req, res) => {
  try {
    const { id } = req.params;

    const property = await prisma.property.findUnique({
      where: { id: parseInt(id) }
    });

    if (!property) {
      req.files?.forEach(file => deleteFile(file.path));
      return errorResponse(res, 'Property not found', 404);
    }

    if (!req.files || req.files.length === 0) {
      return errorResponse(res, 'No images provided', 400);
    }

    const imageData = req.files.map(file => ({
      propertyId: parseInt(id),
      imagePath: file.path,
      caption: req.body.caption || null
    }));

    const images = await prisma.propertyImage.createMany({
      data: imageData
    });

    successResponse(res, images, 'Images added successfully', 201);
  } catch (error) {
    req.files?.forEach(file => deleteFile(file.path));
    errorResponse(res, error.message);
  }
};

const deletePropertyImage = async (req, res) => {
  try {
    const { imageId } = req.params;

    const image = await prisma.propertyImage.findUnique({
      where: { id: parseInt(imageId) }
    });

    if (!image) {
      return errorResponse(res, 'Image not found', 404);
    }

    deleteFile(image.imagePath);

    await prisma.propertyImage.delete({
      where: { id: parseInt(imageId) }
    });

    successResponse(res, null, 'Image deleted successfully');
  } catch (error) {
    errorResponse(res, error.message);
  }
};

module.exports = {
  getAllProperties,
  getPropertyById,
  createProperty,
  updateProperty,
  deleteProperty,
  addPropertyImages,
  deletePropertyImage
};