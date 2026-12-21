const mongoose = require("mongoose")
const bcrypt = require("bcrypt")
const {createTokenForUser} = require("../services/authenticationService")

const userSchema = new mongoose.Schema({

    name:{
        type: String,
        required:true
    },
    email:{
        type:String,
        unique:true,
        required:true
    },
    password:{
        type:String,
        required:true
    },
    profileImage:{
        type:String,
        
    },
    role:{
        type:String,
        enum:['buyer',"seller",`admin`],
        default:"buyer"
    },
    mobileNo:{
        type:String,
        required:true
    }
},
{
    timestamps:true
})


userSchema.pre("save",async function(){
    const user=this

    if(!user.isModified("password")) return
    try{
        const hasshedPassword = await bcrypt.hash(user.password,10)
        user.password = hasshedPassword
    }catch(error){
        console.error(`Backend Password Hashing error: ${error}`);
    }
})

userSchema.static("matchPasswordAndGenerateToken", async function({email,password}){
    const user = await this.findOne({email})

    if(!user) throw new Error("User not found")

    const isMatch = await bcrypt.compare(password, user.password)

    if(!isMatch) throw new Error("Incorrect password")

    const token = createTokenForUser(user)
    return token

})

const user = mongoose.model("user", userSchema)

module.exports = user