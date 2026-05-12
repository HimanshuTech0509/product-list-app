import { ApiProduct, Product } from "@/app/types/product";

export const mapProduct = (product: ApiProduct): Product=>{
    return {
        id:product.id,
        title:product.title,
        price:`$${product.price}`,
        description:product.desciription,
        category:product.category,
        image:product.image,
        rating: product.rating.rate,
        ratingCount:product.rating.count,

    };
}