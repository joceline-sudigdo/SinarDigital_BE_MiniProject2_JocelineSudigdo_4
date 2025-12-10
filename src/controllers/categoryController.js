const prisma = require('../utils/prismaClient');
const { successResponse, errorResponse } = require('../utils/response');

const getAllCategories = async (req, res) => {
  try {
    const categories = await prisma.category.findMany({
      include: {
        _count: {
          select: { properties: true }
        }
      },
      orderBy: { name: 'asc' }
    });

    successResponse(res, categories, 'Categories fetched successfully');
  } catch (error) {
    errorResponse(res, error.message);
  }
};

const getCategoryById = async (req, res) => {
  try {
    const { id } = req.params;

    const category = await prisma.category.findUnique({
      where: { id: parseInt(id) },
      include: {
        properties: {
          take: 10,
          orderBy: { createdAt: 'desc' }
        },
        _count: {
          select: { properties: true }
        }
      }
    });

    if (!category) {
      return errorResponse(res, 'Category not found', 404);
    }

    successResponse(res, category, 'Category fetched successfully');
  } catch (error) {
    errorResponse(res, error.message);
  }
};

const createCategory = async (req, res) => {
  try {
    const { name, description } = req.body;

    const category = await prisma.category.create({
      data: {
        name,
        description
      }
    });

    successResponse(res, category, 'Category created successfully', 201);
  } catch (error) {
    errorResponse(res, error.message);
  }
};

const updateCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description } = req.body;

    const existingCategory = await prisma.category.findUnique({
      where: { id: parseInt(id) }
    });

    if (!existingCategory) {
      return errorResponse(res, 'Category not found', 404);
    }

    const category = await prisma.category.update({
      where: { id: parseInt(id) },
      data: {
        name,
        description
      }
    });

    successResponse(res, category, 'Category updated successfully');
  } catch (error) {
    errorResponse(res, error.message);
  }
};

const deleteCategory = async (req, res) => {
  try {
    const { id } = req.params;

    const category = await prisma.category.findUnique({
      where: { id: parseInt(id) },
      include: {
        _count: {
          select: { properties: true }
        }
      }
    });

    if (!category) {
      return errorResponse(res, 'Category not found', 404);
    }

    if (category._count.properties > 0) {
      return errorResponse(res, 'Cannot delete category with existing properties', 400);
    }

    await prisma.category.delete({
      where: { id: parseInt(id) }
    });

    successResponse(res, null, 'Category deleted successfully');
  } catch (error) {
    errorResponse(res, error.message);
  }
};

module.exports = {
  getAllCategories,
  getCategoryById,
  createCategory,
  updateCategory,
  deleteCategory
};