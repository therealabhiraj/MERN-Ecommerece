const multer = require("multer")
const fs = require("fs")

const storage = multer.diskStorage({
    destination:function(req,file,cb){
        let uploadPath = "./uploads"

        if(file.fieldname == "productImage"){
            uploadPath = "./uploads/productImage"
        }else if(file.fieldname == "profileImage"){
            uploadPath = "./uploads/profileImage"
        }

        fs.mkdirSync(uploadPath, {recursive:true})
        cb(null, uploadPath)
    },
    filename:function(req,file,cb){
        
        cb(null,`${Date.now()}-${file.filename}`)
    }
})

const upload = multer({storage:storage})

module.exports = upload