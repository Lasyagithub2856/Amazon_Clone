import express from 'express'
import expressAsyncHandler from 'express-async-handler'
import Product from '../models/productsModel.js'
import {products} from '../products.js'
import { findByIdOr404 } from '../utils.js'

const productRouter = express.Router();

productRouter.get('/', expressAsyncHandler(async (req,res) => {
    const products = await Product.find({});
    res.send(products);
}));

productRouter.get('/seed', expressAsyncHandler(async(req,res) => {
    const createdProducts = await Product.insertMany(products);
    res.send( {createdProducts} );
}))


productRouter.get('/:id', findByIdOr404(Product, 'Product'), expressAsyncHandler(async(req,res) => {
    res.send(req.doc);
}))


export default productRouter;
