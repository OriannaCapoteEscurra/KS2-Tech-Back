const { House, User } = require('../models');

const createHouse = async (req, res) => {
  try {
    const { address, price, status } = req.body;
    const sellerId = req.user.id;
    
    const newHouse = await House.create({
      address,
      price,
      status: status || 'available',
      sellerId
    });
    
    res.status(201).json({ message: 'House created successfully', house: newHouse });
  } catch (error) {
    res.status(500).json({ message: 'Error creating house', error: error.message });
  }
};

const getAllHouses = async (req, res) => {
  try {
    const houses = await House.findAll({
      include: [{
        model: User,
        as: 'seller',
        attributes: ['id', 'name', 'email']
      }]
    });
    res.status(200).json(houses);
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving houses', error: error.message });
  }
};

const getHouseById = async (req, res) => {
  try {
    const { id } = req.params;
    const house = await House.findByPk(id, {
      include: [{
        model: User,
        as: 'seller',
        attributes: ['id', 'name', 'email']
      }]
    });
    
    if (!house) {
      return res.status(404).json({ message: 'House not found' });
    }
    
    res.status(200).json(house);
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving house', error: error.message });
  }
};

const updateHouse = async (req, res) => {
  try {
    const { id } = req.params;
    const { address, price, status } = req.body;
    
    const house = await House.findByPk(id);
    if (!house) {
      return res.status(404).json({ message: 'House not found' });
    }
    
    await house.update({ address, price, status });
    res.status(200).json({ message: 'House updated successfully', house });
  } catch (error) {
    res.status(500).json({ message: 'Error updating house', error: error.message });
  }
};

const deleteHouse = async (req, res) => {
  try {
    const { id } = req.params;
    
    const house = await House.findByPk(id);
    if (!house) {
      return res.status(404).json({ message: 'House not found' });
    }
    
    await house.destroy();
    res.status(200).json({ message: 'House deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting house', error: error.message });
  }
};

module.exports = {
  createHouse,
  getAllHouses,
  getHouseById,
  updateHouse,
  deleteHouse
};
