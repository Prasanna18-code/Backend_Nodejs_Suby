const Firm = require('../models/Firm');
const Vendor = require('../models/Vendor');
const multer = require('multer');
const path = require('path');
  const storage = multer.diskStorage({
        destination: function (req, file, cb) {
            cb(null, "uploads/"); // folder where images will be stored
        },
        filename: function (req, file, cb) {
            cb(
                null,
                Date.now() + path.extname(file.originalname) // e.g. 162367676.png
            );
        },
    });
    const upload = multer({ storage: storage });

const addfirm = async (req, res) => {
  
        try {
              const { firmname, area, category, region, offer } = req.body;
                  const image = req.file ? req.file.filename : undefined;
    const vendor = await Vendor.findById(req.vendorId);
    
 
    const firm = new Firm({
        firmname,area, category, region, offer, image, vendor: vendor._id
    })

    const savedFirm =await firm.save();
    vendor.firm.push(savedFirm);
    await vendor.save();
   return res.status(201).json({ message: 'Firm added successfully' });

    }catch(err) {
            console.error(err);
            res.status(500).json({ message: 'Serverror' });
        }
}
const deleteFirmById = async (req, res) => {
    try{
    const firmId = req.params.firmId;
    const deletedFirm = await Firm.findByIdAndDelete(firmId);
    if(!deletedFirm){
        return res.status(404).json({message: 'Firm not found'});
    }
    }catch(err) {
console.error(err);
res.status(500).json({ message: 'Serverror' });
    }
}
module.exports = {addfirm:[upload.single('image'), addfirm], deleteFirmById};