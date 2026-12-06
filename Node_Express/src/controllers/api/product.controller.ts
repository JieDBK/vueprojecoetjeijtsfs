import type { Request, Response } from 'express';

import {Product} from "../../models/Product.js"
import { AppDataSource } from "../../data-source.js";
import { Like } from 'typeorm';
import { Category } from '../../models/Category.js';
import { validateCreateProduct, type CreateProductDto, type ProductResponseDto, type UpdateProductDto } from '../../dtos/product.dto.js';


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
async function addProduct(dto: CreateProductDto, res: Response) {
 const category = await categoryRepository.findOneBy({ id: dto.categoryId });
 if (!category) {
   return res.status(404).json({ message: "Category not found" });
 }

 const newProduct = productRepository.create({
   name: dto.name,
   description: dto.description,
   price: dto.price,
   category
 });

 const savedProduct = await productRepository.save(newProduct);
 const response: ProductResponseDto = {
   id: savedProduct.id,
   name: savedProduct.name,
   description: savedProduct.description,
   price: savedProduct.price,
   category: savedProduct.category
 };

 return res.status(201).json(response);
}

async function createProduct(req: Request, res: Response) {
    const product = req.body
    const dto: CreateProductDto = {
        name: product.name,
        description: product.description,
        price: Number(product.price),
        categoryId: Number(product.categoryId)
    }

    const validation = validateCreateProduct(dto)
    if (!validation.isValid)
    {
        return res.status(400).json({ errors: validation.errors });
    }

    return addProduct(dto, res)
}

async function updateProduct(req: Request, res: Response)
{
    const reqProduct = req.body
    const dto: UpdateProductDto = {
        name: reqProduct.name,
        description: reqProduct.description,
        price: reqProduct.number,
        categoryId: reqProduct.category.id
    }
    const validation = validateCreateProduct(dto)
    if (!validation.isValid)
    {
        return res.status(400).json({ errors: validation.errors });
    }
    
    const product = await productRepository.findOne({
        where: { id: reqProduct.params.id },
    });

    if (!product)
    {
        return res.status(404).json("Product not found")
    }

    if (dto.name !== undefined)
    {
        product.name = dto.name
    }

    if (dto.description !== undefined)
    {
        product.description = dto.description
    }

    if (dto.price !== undefined)
    {
        product.price = dto.price
    }

    if (dto.categoryId !== undefined)
    {
        const category = await categoryRepository.findOneBy({ id: dto.categoryId })
        if (!category)
        {
            return res.status(404).json("Category not found")
        }
        product.category = category
    }

    const savedProduct = await productRepository.save(product)
    const responseDto : ProductResponseDto = {
        id: savedProduct.id,
        name: savedProduct.name,
        description: savedProduct.description,
        price: savedProduct.price,
        category: savedProduct.category
    }

    return responseDto

}

async function deleteProduct(req: Request, res: Response) {
    const productId = Number(req.params.id);
    if (!Number.isInteger(productId) || productId <= 0) {
        return res.status(400).json({ message: "Invalid product id" });
    }

    const result = await productRepository.delete(productId);
    if (result.affected === 0) {
        return res.status(404).json({ message: "Product not found" });
    }

    return res.status(204).send();
}

export {getAllProduct, getProduct, createProduct, updateProduct, deleteProduct}