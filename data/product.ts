export type Product={
    id: number;
    name: string;
    price:number;
    image:string;
    quantity:number;

}

export const products: Product[] =[

    {
        id:1,
        name: "Running Shoes",
        price:10,
        image:"https://i.pinimg.com/736x/bf/ca/4b/bfca4b0a97a0dd17312b2c01ac44c680.jpg",
        quantity:1
    },

    {
        id:2,
        name:"T-Shirt",
        price:20,
        image:"https://i.pinimg.com/736x/ff/55/b5/ff55b572cdc9e5c7bcb9e1e46aca153b.jpg",
         quantity:1
    },

    {
        id:3,
        name:"Watch",
        price:15,
        image:"https://i.pinimg.com/736x/d8/e0/67/d8e067de7fb5b0f5549419d34b5b3f2a.jpg",
         quantity:1
    },

    {
        id:4,
        name:"Backpack",
        price:12,
        image:"https://i.pinimg.com/1200x/17/35/f4/1735f408ebb690a8686b07393ceffc29.jpg",
         quantity:1
    }

];