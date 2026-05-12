

import { apiClient } from "../api/apiClient";

import { mapProduct } from "../(tabs)/mappers/productMapper";

import { ApiProduct, Product } from "../types/product";

export const productService={
    getProducts: async (): Promise<Product[]> =>{
        const products= await apiClient.get<ApiProduct[]>("/products");




        return products.map(mapProduct);
    },

    getProductById: async (id: string): Promise<Product>=>{
        const product=await apiClient.get<ApiProduct> ('/products/${id}');
        return mapProduct(product);
    }
}