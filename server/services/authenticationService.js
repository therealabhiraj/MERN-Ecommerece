const jwt = require("jsonwebtoken")
const secret = "jhjqsb@kljj#kdjfvn$kjwenf%uhsdjbbv[[]lis[pvkv[w0gdkv"

function createTokenForUser(user){
    try {
        const payload = {
            _id:user._id,
            name:user.name,
            email:user.email,
            profileImage:user.profileImage,
            role:user.role
        }
        const token = jwt.sign(payload,secret,{expiresIn:"1d"})
        return token
    } catch (error) {
        console.error(`Backend Token Creation for user error: ${error}`);
    }
}

function validateToken(token){
    try {
        return jwt.verify(token,secret)
    } catch (error) {
        console.error(`Backend validate Token Error: ${error}`);
    }
}

module.exports = {createTokenForUser,validateToken}