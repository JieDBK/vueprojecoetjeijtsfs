import type { Request, Response } from 'express';

import {Product} from "../../models/Product.js"
import { AppDataSource } from "../../data-source.js";
import { Like } from 'typeorm';
import { Category } from '../../models/Category.js';
import { validateCreateProduct, type CreateProductDto, type ProductResponseDto } from '../../dtos/product.dto.js';


const productRepository = AppDataSource.getRepository(Product)
const categoryRepository = AppDataSource.getRepository(Category)

async function getAllProduct(req: Request, res: Response) {
    const filters: any = {}
    if(req.query.categoryId) {
        filters.category = {id: Number(req.query.categoryId)}
    }

    if (req.query.name){
        filters.name = Like(`%${req.query.name}%`)
    }
    const allProducts = await productRepository.find({where: filters, relations: {category: true}});
    const response: ProductResponseDto[] = allProducts.map(product => ({
        id: product.id,
        name: product.name,
        description: product.description,
        price: product.price,
        category: product.category
    }))
    res.json(response)
}

async function getProduct(req: Request, res: Response) {
    const paramID = Number(req.params.id)
    const product = await productRepository.findOne({relations: {category: true}, where: {id: paramID}});

    if (!product) {
        res.status(404).json({message: "Product not found"})
        return
    }
    console.log(product)

    const response: ProductResponseDto = {
        id: product.id,
        name: product.name,
        description: product.description,
        price: product.price,
        category: product.category
        
    }
    res.json(response)
}
async function addProduct(req: Request, res: Response) {
  const product = req.body
  if (product.name == "" || product.description == "" || product.price == "" || isNaN(product.price)) {
    res.status(400).send("Product form invalid!");
    return;
  }

 // Create a partial Product object, ready for my ORM
 const newProduct = productRepository.create({
 name: req.body.name,
 description: req.body.description,
 price: Number(req.body.price)
 })

 const bookCategory = await categoryRepository.findOneBy({
  name: "Books"
 })

 if(bookCategory) {
   newProduct.category = bookCategory
 }

 // Save it to the database, returns new product including the generated id
 const savedProduct = await productRepository.save(newProduct)
 console.log(`New product saved with id ${savedProduct.id}`)
//  res.status(201).json(savedProduct)
 const response: ProductResponseDto = {
    id: savedProduct.id,
    name: savedProduct.name,
    description: savedProduct.description,
    price: savedProduct.price,
    category: savedProduct.category
 }

 res.status(201).json(response)
}

function createProduct(req: Request, res: Response)
{
    const product = req.body
    const dto: CreateProductDto = {
        name: product.name,
        description: product.description,
        price: product.number,
        categoryId: product.category.id
    }

    const validation = (validateCreateProduct(dto))
    if (!validation.isValid)
    {
        return res.status(400).json({ errors: validation.errors });
    }

    addProduct(req, res)
}
export {getAllProduct, getProduct, createProduct}