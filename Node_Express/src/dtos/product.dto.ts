import type { Category } from "../models/Category.js";

export interface CreateProductDto {
  name: string;
  description: string;
  price: number;
  categoryId: number;
}

export interface UpdateProductDto {
  name?: string;
  description?: string;
  price?: number;
  categoryId?: number;
}

export interface ProductResponseDto {
  id: number;
  name: string;
  description: string;
  price: number;
  category: Category;
}

export function validateCreateProduct(dto: any): { isValid: boolean; errors: string[] } {
  const errors: string[] = [];

  if (!dto.name || typeof dto.name !== "string") {
    errors.push("Name is required and must be a string");
  } else if (dto.name.length < 3) {
    errors.push("Name must be at least 3 characters long");
  }

  if (!dto.description || typeof dto.description !== "string") {
    errors.push("Name is required and must be a string");
  }

  if (!dto.price || typeof dto.price !== "number") {
    errors.push("Price is required and must be a number");
  } else if (dto.price <= 0) {
    errors.push("Price must be at greater than 0");
  }

  if (!dto.categoryId || typeof dto.categoryId !== "number") {
    errors.push("Category Id is required and must be a number");
  }

  return {
    isValid: errors.length === 0,
    errors: errors,
  };
}

export function validateUpdateProduct(dto: any): { isValid: boolean; errors: string[] } {
  const errors: string[] = [];
  // All fields are optional, but if provided must be valid
  // Write the validation code ...

    if (dto.name && typeof dto.name !== "string") {
      errors.push("Name must be a string");
    } else if (dto.name.length < 3) {
      errors.push("Name must be at least 3 characters long");
    }

    if (dto.description || typeof dto.description !== "string") {
      errors.push("Description must be a string");
    }

    if (dto.price || typeof dto.price !== "number") {
      errors.push("Price must be a number");
    } else if (dto.price <= 0) {
      errors.push("Price must be at greater than 0");
    }

    if (dto.categoryId || typeof dto.categoryId !== "number") {
      errors.push("Category Id must be a number");
    }

  return {
    isValid: errors.length === 0,
    errors: errors
  };
}
