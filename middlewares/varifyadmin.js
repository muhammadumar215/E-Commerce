
function checkRole(role){
    return (req,res,next) => {
        if(req.user.role !== 'admin'){
            return res.status(403).json({success:false, Message: "Access Denied, you are not allowed to do this"});
        }
        next();
    }
}

module.exports = checkRole;