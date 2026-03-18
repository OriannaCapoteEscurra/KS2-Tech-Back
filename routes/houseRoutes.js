const express = require('express');
const router = express.Router();
const { createHouse, getAllHouses, getHouseById, updateHouse, deleteHouse } = require('../controllers/houseController');
const authenticateToken = require('../middlewares/authMiddleware');
const { validateHouse } = require('../middlewares/validateMiddleware');

router.use(authenticateToken);

router.post('/', validateHouse, createHouse);
router.get('/', getAllHouses);
router.get('/:id', getHouseById);
router.put('/:id', updateHouse);
router.delete('/:id', deleteHouse);

module.exports = router;
