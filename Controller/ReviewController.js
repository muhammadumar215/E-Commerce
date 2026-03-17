const reviewModel = require("../Models/ReviewModel");
const orderModel = require("../Models/ordersModel");

const addRating = async (req,res) => {
    try{
        const productId = req.params.id;
        const userId = req.user._id;
        const {stars,comment} = req.body;

        if(!stars && !comment){
            return res.status(400).json({success:false,Message:"Review is missing"})
        }
        if(stars < 1 || stars > 5){
            return res.status(400).json({success:false,Message:"star rating must be between 1 to 5"});
        }
        const alreadyreview = await reviewModel.findOne({user:userId, product:productId});
        if(alreadyreview){
            return res.status(400).json({success:false,Message:"You have already reviewed this product"});
        }      
        const UserBuyProductandDelivered = await orderModel.findOne({user:userId, "products.productId" :productId, status:"Completed"});
        if(!UserBuyProductandDelivered){
            return res.status(400).json({success:false,Message:"Invalid Request, unauthorized user"});
        }

        const review = await reviewModel.create({
            user:userId,
            product:productId,
            stars: stars,
            comment:comment
        });
        return res.status(200).json({success:true,review});
    }
    catch(err){
        console.log(err);
        return res.status(500).json({success:false,Message:"Add Rating failed"});
    }
}
const CalculateAverageRating = async(req,res) => {
    try{
        const userId = req.user?._id;
        const productId = req.params.id;
        if(!userId || !productId){
            return res.status(400).json({success:false,Message:"Invalid Request, unauthorized user"})
        }
        const getReviews = await reviewModel.find({product:productId});
        if(getReviews.length === 0){
            return res.status(200).json({success:true,averageStarRating: 0});
        }
        const total = getReviews.reduce((accumlator,value) => {
            return accumlator + value.stars;
        },0);

        const averageStarRating = total / getReviews.length;
        return res.status(200).json({success:true,averageStarRating});

    }
    catch(err){
        console.log(err);
        return res.status(500).json({success:false,Message:"Calculating Average Rating failed"});
    }
}
const getReviews = async (req,res) => {
    try{
        const productId = req.params.id;
        const userId = req.user._id;
        if(!productId || !userId){
            return res.status(400).json({success:false,Message:"Invalid Request, Un-Authorized user"});
        }
        const getreviews = await reviewModel.find({product:productId}).populate('user',"username");
        return res.status(200).json({success:true,getreviews});
     }
    catch(err){
        console.log(err);
        return res.status(500).json({success:false,Message:"Getting Review failed"});
    }
}

const ShowLinkConditions = async(req,res) => {
    try{
        const userId = req.user?._id;
        const productId = req.params.id;
        if(!userId || !productId){
            return res.status(400).json({canReview:false , Message:"Un-Authorized User"});
        }
        const UserBuyThisProductAndCompleted = await orderModel.findOne({user:userId,'products.productId':productId, status:"Completed"});
        if(!UserBuyThisProductAndCompleted){
            return res.status(200).json({canReview:false,Message:"Invalid Request, Un-Authorized User"});
        }
        const alreadyreview = await reviewModel.findOne({user:userId,product:productId});
        if(alreadyreview){
            return res.status(200).json({canReview:false,Message:"User already reviewed this product"});
        }
        return res.status(200).json({canReview: true,Message:"Show Link, How was your experience to this product?"})

    }
    catch(err){
        console.log(err);
        return res.status(500).json({success:false,Message:"Checking conditions for link failed"});
    }
} 

module.exports = {addRating,getReviews,CalculateAverageRating,ShowLinkConditions};


