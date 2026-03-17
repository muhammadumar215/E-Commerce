const multer = require("multer");
const path = require("path");

const storage = multer.diskStorage({
    destination(req,file,cb){
        cb(null, 'uploads/');
    },
    filename(req,file,cb){
        cb(null, `${Date.now()}-${file.originalname}`);
    }
});

function fileFilter(req,file,cb){
    const allowedTypes = /jpg|jpeg|png/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);
    if(extname && mimetype){
         cb(null, true)
    }
    
    else{
        cb(new Error("images are only accepted jpg,jpeg,png"));
        
    }
}
const filelimits = {
    fileSize: 2*1024*1024  // max 12Mb image
}



const uploads = multer({storage,fileFilter, limits: filelimits});
module.exports = uploads;