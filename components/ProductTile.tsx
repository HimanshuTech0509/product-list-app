import {View, Text, Image, TouchableOpacity} from "react-native";
import { useProductStore, useCartStore } from "@/store/cartStore";

type ProductTileProps={
    id:number
    productName: string;
    imagePath:string;
    price:number;
    currentValue:number;

}

export default function ProductTile(
    {id,productName, imagePath, price, currentValue}:ProductTileProps
){
    const increase = useProductStore((state) => state.increaseQuantity);
    const decrease = useProductStore((state) => state.decreaseQuantity);
    const resetQuantity = useProductStore((state) => state.resetQuantity);
    const addToCart = useCartStore((state) => state.addToCart);

    function handleAddToCart() {
        addToCart({ id, name: productName, image: imagePath, price, quantity: currentValue });
        resetQuantity(id);
    }
    return(
        <View className="flex-1 m-2 bg-orange-200 rounded-xl p-3">


           <View className="w-full items-center">
            <Image
            source={{uri:imagePath}}
            className="h-[100px] w-[100px] object-cover rounded-lg">
                
            </Image>
            </View>

            

            <Text className="mt-2 text-semibold text-xl">
                {productName}
            </Text>

            <Text className="mt-2 text-semibold text-2xl">
                ${price}
            </Text>

           

       
        

            <View className="w-full flex flex-row justify-between  items-center">
                <TouchableOpacity onPress={()=>decrease(id)}  className="bg-white px-2 py-1 rounded-md">
                    <Text>-</Text>
                </TouchableOpacity>
                <Text>{currentValue}</Text>
                <TouchableOpacity  onPress={()=>increase(id)} className="bg-white px-2 py-1 rounded-md">
                    <Text>+</Text>
                </TouchableOpacity>
            </View>
           
         
                <TouchableOpacity onPress={handleAddToCart} className="mt-3 bg-blue-200 rounded-lg p-2 items-center justify-center"><Text>Add to cart</Text></TouchableOpacity>
     

          
           </View>
        
    );
}