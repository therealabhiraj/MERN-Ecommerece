async function restrictToLoggedInUserOnly(req,res,next){
    try {
        if(!req.user){
            return res.status(401).json({success:false,error:"Unauthorised User"})
        }
        next();
    } catch (error) {
        console.error(`Logged-In Guard Error: ${error}`);
        return res.status(500).json({ success: false, error: "Internal Server Error" });
    }
}

module.exports = {restrictToLoggedInUserOnly}