import Product from "../model/product.js";
import { isAdmin } from "./userController.js";

export async function createProduct(req,res){

   if (isAdmin(req)){
    res.status(403).json({
        message:"You are not authorized to create a product"
    });
    return;
   }

    try{
        const productsData = req.body;

    const product = new Product(productsData)

    await product.save()

    res.json(
        {
            message: "Product created successfully",
            products: product
        }
    );

    }catch(err){
        console.error(err);
        res.status(500).json({
            message:"Failed to create product",
        });
    }
    
}

export async function getProducts (req,res){
    try{
        const products = await Product.find()
    res.json(products );

    }catch(err){
        console.error(err);
        res.status(500).json({
            message:"Failed to create product",
        });
    }

}