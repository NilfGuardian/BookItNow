import Service from '../models/Service.js';

export const createService = async (req, res, next) => {
  try {
    const { name, description, duration, price, category, image } = req.body;

    // Validation
    if (!name || !description || !duration || price === undefined || !category) {
      return res.status(400).json({
        success: false,
        message: 'Name, description, duration, price, and category are required',
      });
    }

    const service = new Service({
      name,
      description,
      duration,
      price,
      category,
      image,
    });

    await service.save();

    res.status(201).json({
      success: true,
      message: 'Service created successfully',
      service,
    });
  } catch (error) {
    next(error);
  }
};

export const getAllServices = async (req, res, next) => {
  try {
    const { category, page = 1, limit = 10 } = req.query;

    const filter = { isActive: true };
    if (category) {
      filter.category = category;
    }

    const skip = (page - 1) * limit;
    const services = await Service.find(filter).skip(skip).limit(parseInt(limit));
    const total = await Service.countDocuments(filter);

    res.status(200).json({
      success: true,
      services,
      pagination: {
        total,
        page: parseInt(page),
        limit: parseInt(limit),
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    next(error);
  }
};

export const getServiceById = async (req, res, next) => {
  try {
    const { id } = req.params;

    const service = await Service.findById(id);
    if (!service) {
      return res.status(404).json({ success: false, message: 'Service not found' });
    }

    res.status(200).json({
      success: true,
      service,
    });
  } catch (error) {
    next(error);
  }
};

export const updateService = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { name, description, duration, price, category, image, isActive } = req.body;

    const service = await Service.findById(id);
    if (!service) {
      return res.status(404).json({ success: false, message: 'Service not found' });
    }

    if (name) service.name = name;
    if (description) service.description = description;
    if (duration) service.duration = duration;
    if (price !== undefined) service.price = price;
    if (category) service.category = category;
    if (image) service.image = image;
    if (isActive !== undefined) service.isActive = isActive;

    await service.save();

    res.status(200).json({
      success: true,
      message: 'Service updated successfully',
      service,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteService = async (req, res, next) => {
  try {
    const { id } = req.params;

    const service = await Service.findByIdAndUpdate(
      id,
      { isActive: false },
      { new: true }
    );

    if (!service) {
      return res.status(404).json({ success: false, message: 'Service not found' });
    }

    res.status(200).json({
      success: true,
      message: 'Service deactivated successfully',
      service,
    });
  } catch (error) {
    next(error);
  }
};
