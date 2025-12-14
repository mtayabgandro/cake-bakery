const express = require('express');
const multer = require('multer');
const { protect, admin } = require('../middleware/auth');
const { uploadImage, deleteImage } = require('../utils/cloudinary');
const Product = require('../models/Product');

const router = express.Router();

// Configure multer for memory storage (for Cloudinary)
const storage = multer.memoryStorage();
const upload = multer({
  storage: storage,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB limit
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed'), false);
    }
  },
});

// @route   POST /api/upload
// @desc    Upload single or multiple images
// @access  Private/Admin
router.post('/', protect, admin, upload.array('images', 10), async (req, res) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ message: 'No images uploaded' });
    }

    const uploadedImages = [];

    for (const file of req.files) {
      // Create a readable stream from buffer for Cloudinary
      const fileStream = {
        stream: require('stream').Readable.from(file.buffer),
      };

      const result = await uploadImage(fileStream, 'cake-bakery/products');
      uploadedImages.push(result);
    }

    res.json({
      message: 'Images uploaded successfully',
      images: uploadedImages,
    });
  } catch (error) {
    res.status(500).json({ message: 'Upload failed', error: error.message });
  }
});

// @route   POST /api/upload/product/:productId
// @desc    Add images to a product
// @access  Private/Admin
router.post('/product/:productId', protect, admin, upload.array('images', 10), async (req, res) => {
  try {
    const product = await Product.findById(req.params.productId);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ message: 'No images uploaded' });
    }

    const uploadedImages = [];

    for (const file of req.files) {
      const fileStream = {
        stream: require('stream').Readable.from(file.buffer),
      };

      const result = await uploadImage(fileStream, 'cake-bakery/products');
      uploadedImages.push(result);
      product.images.push(result);
    }

    await product.save();

    res.json({
      message: 'Images added successfully',
      images: uploadedImages,
      product,
    });
  } catch (error) {
    res.status(500).json({ message: 'Upload failed', error: error.message });
  }
});

// @route   DELETE /api/upload/product/:productId/image/:imageIndex
// @desc    Remove an image from a product
// @access  Private/Admin
router.delete('/product/:productId/image/:imageIndex', protect, admin, async (req, res) => {
  try {
    const product = await Product.findById(req.params.productId);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    const imageIndex = parseInt(req.params.imageIndex);
    if (imageIndex < 0 || imageIndex >= product.images.length) {
      return res.status(400).json({ message: 'Invalid image index' });
    }

    const imageToDelete = product.images[imageIndex];

    // Delete from Cloudinary if public_id exists
    if (imageToDelete.public_id) {
      await deleteImage(imageToDelete.public_id);
    }

    // Remove from product
    product.images.splice(imageIndex, 1);
    await product.save();

    res.json({
      message: 'Image removed successfully',
      product,
    });
  } catch (error) {
    res.status(500).json({ message: 'Delete failed', error: error.message });
  }
});

module.exports = router;

