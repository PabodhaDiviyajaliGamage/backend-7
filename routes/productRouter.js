import express from 'express';
import { createProduct, getProducts } from '../Controls/productController';
const productRouter = express.Router();

productRouter.get("/",getProducts);
productRouter.post("/",createProduct)

export default productRouter;