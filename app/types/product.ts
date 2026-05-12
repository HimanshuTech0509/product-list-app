export type Product={
    id: number;
    title:string;
    price:string;
    description:string;
    category:string;
    image:string;
    rating:number;
    ratingCount:number;
}


export type ApiProduct={
    id:number;
    title:string;
    price:string;
    desciription:string;
    category:string;
    image:string;
    rating: {
        rate:number;
        count:number;
    }
}
