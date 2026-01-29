const multer = require('multer');
const path = require('path');

// 1. Storage Setting (Kahan aur kis naam se save ho)
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/'); // Humne jo folder banaya usmein jayegi
    },
    filename: (req, file, cb) => {
        // Photo ka naam unique rakhne ke liye timestamp add karna
        cb(null, Date.now() + path.extname(file.originalname)); 
    }
});

// 2. File Filter (Sirf Images allow karne ke liye)
const fileFilter = (req, file, cb) => {
    if (file.mimetype.startsWith('image')) {
        cb(null, true);
    } else {
        cb(new Error('Sirf images upload ho sakti hain!'), false);
    }
};

const upload = multer({ storage, fileFilter });

module.exports = upload;