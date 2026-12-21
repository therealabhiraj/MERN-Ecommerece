const products = require("../models/product")
const productFeatures = require("../models/productFeature")
const { applySearch, applyFilter, applySort, applyPagination } = require("../util/functionality")
const { populateProductReferences } = require("../util/populateProductReferences")

async function handleGetAllProducts(req, res) {
    try {
        const searchFilter = await applySearch(req.query);
        const filter = await applyFilter(req.query);

        const combinedFilter = {
            ...searchFilter,
            ...filter
        };

        let query = products.find(combinedFilter);

        query = applySort(query, req.query);
        query = applyPagination(query, req.query);

        const productRecords = await query.lean();
        const processedProducts = await populateProductReferences(productRecords)
        const totalProductCount = await products.countDocuments();

        if (processedProducts.length <= 0) {
            return res.status(404).json({ success: false, error: "No product found" });
        }

        return res.status(200).json({
            success: true,
            message: "Products found",
            totalProductCount: totalProductCount,
            count: processedProducts.length,
            data: processedProducts
        });
    } catch (error) {
        console.error(`Backend GetAllProducts error: ${error}`);
        return res.status(500).json({ success: false, error: `Internal Server error: ${error.message}` });
    }
}

async function handleCreateProduct(req, res) {
    try {
        const body = req.body

        if (!body.name || !body.initialPrice || !body.finalPrice || !body.brand || !req.file || !body.description || !body.categories || !body.discountPercentage || !body.color || !body.size) {
            return res.status(400).json({ success: false, error: "Missing required product text or feature metrics" });
        }

        let fileURL = ""
        if (req.file) {
            fileURL = `/uploads/productImage/${req.file.filename}`
        }

        const createdFeature = await productFeatures.create({
            initialPrice: body.initialPrice,
            finalPrice: body.finalPrice,
            discountPercentage: body.discountPercentage,
            color: body.color,
            size: Array.isArray(body.size) ? body.size : [body.size],
            brand: body.brand,
            description: body.description,
            categories: Array.isArray(body.categories) ? body.categories : [body.categories],
            mainImage: fileURL,
            images: req.files ? req.files.map(file => `/uploads/productImage/${file.filename}`) : [fileURL]
        })

        const createdProduct = await products.create({
            name: body.name,
            feature: createdFeature._id,
            productOwner: req.user._id
        })

        return res.status(201).json({ success: true, message: "Product created successfully", data: createdProduct })

    } catch (error) {
        console.error(`Backend product Creation error:${error}`);
        return res.status(500).json({ success: false, error: `Internal Server error: ${error.message}` })
    }
}


async function handleGetProductById(req,res){
    try {
        const productId = req.params.productId
    
        const productRecord = await products.findById(productId).lean()
    
        if(!productRecord) return res.status(404).json({success:false, error:"No product found with such id"})

        const [foundProduct] = await populateProductReferences([productRecord])
    
        return res.status(200).json({success:true, message:"Found Product", data:foundProduct})
    } catch (error) {
        console.error(`Backend getProductById error:${error}`);
        return res.status(500).json({success:false,error:`Internal Server error: ${error}`})
    }

}

async function handleDeleteProduct(req,res){

    try {
        const productId = req.params.productId
        
        const productToDelete = await products.findById(productId)

        if(!productToDelete) return res.status(404).json({success:false, error:"No product found with such id"})

        if(productToDelete.feature){
            await productFeatures.findByIdAndDelete(productToDelete.feature)
        }

        


        const deletedProduct = await products.findByIdAndDelete(productId)

        if(!deletedProduct) return res.status(404).json({success:false, error:"No product found with such id"})

        return res.status(200).json({success:true, message:"Product deleted successfully", data:deletedProduct}) 
    } catch (error) {
        console.error(`Backend product deletion error:${error}`);
        return res.status(500).json({success:false,error:`Internal Server error: ${error}`})
    }
}


async function handleUpdateProduct(req, res) {
    try {
        const productId = req.params.productId
        const body = req.body

        const productToUpdate = await products.findById(productId).populate("feature")
        if (!productToUpdate) return res.status(404).json({ success: false, error: "No product found with such id" })

        const updatedFeatureData = {}
        const updatedProductData = {}

        if (req.file) {
            updatedFeatureData.mainImage = `/uploads/productImage/${req.file.filename}`
        }
        
        if (body.name) updatedProductData.name = body.name
        if (body.initialPrice) updatedFeatureData.initialPrice = body.initialPrice
        if (body.finalPrice) updatedFeatureData.finalPrice = body.finalPrice
        if (body.discountPercentage) updatedFeatureData.discountPercentage = body.discountPercentage
        if (body.color) updatedFeatureData.color = body.color
        if (body.size) updatedFeatureData.size = Array.isArray(body.size) ? body.size : [body.size]
        if (body.brand) updatedFeatureData.brand = body.brand
        if (body.description) updatedFeatureData.description = body.description
        if (body.categories) updatedFeatureData.categories = Array.isArray(body.categories) ? body.categories : [body.categories]
        
        if (productToUpdate.feature) {
            await productFeatures.findByIdAndUpdate(productToUpdate.feature._id, { $set: updatedFeatureData }, { new: true, runValidators: true })
        }

        const updatedProduct = await products.findByIdAndUpdate(productId, { $set: updatedProductData }, { new: true, runValidators: true }).populate("feature")
        return res.status(200).json({ success: true, message: 'Product updated Successfully', data: updatedProduct })
    } catch (error) {
        console.error(`Backend product updation error:${error}`);
        return res.status(500).json({ success: false, error: `Internal Server error: ${error.message}` })
    }
}

module.exports = {handleGetAllProducts,handleCreateProduct,handleGetProductById,handleDeleteProduct,handleUpdateProduct}