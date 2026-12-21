const user = require("../models/user")
const {validateToken} = require("../services/authenticationService")

function checkForAuthentication(cookieName){
    return async  (req,res,next)=>{

        const tokenCookieValue = req.cookies[cookieName]
        if(!tokenCookieValue) return next()
        try {
            const userPayload = validateToken(tokenCookieValue)

            const dbUser = await user.findById(userPayload._id).select("-password")

            if(dbUser){
                req.user = {
                    ...dbUser._doc,
                    tokenString : tokenCookieValue
                }
            }
        } catch (error) {
            console.error(`Backend Cookie authentication Error: ${error}`);
        }
        next()
    }
}

module.exports = {checkForAuthentication}