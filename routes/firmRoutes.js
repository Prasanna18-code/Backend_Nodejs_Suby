const express= require('express');
const router = express.Router();
const verifyToken = require('../middlewares/verifyToken');
const firmController = require('../controllers/firmControllers');
router.post('/add-firm', verifyToken, firmController.addfirm);
router.get('/uploads/:imageName',(req,res)=>{
    const imageName = req.params.imageName;
    res.headersSent('Content-Type');
    res.sendFile(path.join(__dirname, '../uploads/', imageName));
})
router.delete('/:firmId', verifyToken, firmController.deleteFirmById);
module.exports = router;