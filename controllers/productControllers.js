const Product = require('../models/Product');
const multer = require('multer');
const path = require('path');
const Firm = require('../models/Firm');

 const storage = multer.diskStorage({
        destination: function (req, file, cb) {
            cb(null, "uploads/"); // folder where images will be stored
        },
        filename: function (req, file, cb) {
            cb(
                null,
                Date.now() + path.extname(file.originalname)// e.g. 162367676.png
            );
        },
    });
    const upload = multer({ storage: storage });

    const addProduct = async (req, res) => {
        try{
        const {productName, price, category, bestSeller, description} = req.body;
        const image = req.file ? req.file.filename : undefined;
        const firmId = req.params.firmId; // Assuming firmId is set in the request by authentication middleware
        const firm = await Firm.findById(firmId);
        if (!firm) {
            return res.status(404).json({message: 'Firm not found'});
        }
        const resturantName = firm.firmname;
        const product = new Product({
            productName,
            price,
            category,
            image,
            bestSeller,
            description, 
            firm: firm._id
        });
        const savedProduct = await product.save();
         firm.products.push(savedProduct);
        
        await firm.save();
        res.status(201).json({resturantName, savedProduct});
    }
    catch(err){
        console.error(err);
        res.status(500).json({message: 'Servrror'});
    }
}
const getProductByFirm = async (req, res) => {
    const firmId = req.params.firmId;
    const firm = await Firm.findById(firmId);
    if (!firm) {
        return res.status(404).json({message: 'Firm not found'});
    }
    const products = await Product.find({firm: firmId});
    res.status(200).json({products});
}
const deleteProductById = async (req, res) => {
    try{
       const productId = req.params.productId;
       const deletedProduct = await Product.findByIdAndDelete(productId);
       if(!deletedProduct){
        return res.status(404).json({message: 'Product not found'});
       }
    }catch(err){
        console.error(err);
        res.status(500).json({message: 'Server error'});
    }
}

    module.exports = {addProduct:[upload.single('image'), addProduct],getProductByFirm, deleteProductById};

    
