import {Text, View, Image, TouchableOpacity} from "react-native";
import { useCartStore } from "@/store/cartStore";

type CartTileProps={
    id:number
    productName: string;
    imagePath:string;
    price:number;
    currentValue:number;
}

export default function CartTile(
    {id, productName, imagePath, price, currentValue}:CartTileProps
){
    const increase = useCartStore((state) => state.increaseCartQuantity);
    const decrease = useCartStore((state) => state.decreaseCartQuantity);

    return (
        <View className="rounded-xl bg-blue-200 w-full mb-3 p-3 flex flex-row items-center gap-3">
            <Image
                source={{uri: imagePath}}
                style={{height: 80, width: 80, borderRadius: 8}}
            />
            <View className="flex-1">
                <Text className="font-semibold text-black text-lg">{productName}</Text>
                <Text className="text-black text-base">${price}</Text>
                <View className=" bg-purple-500 w-[200px]  h-[30px] flex-row items-center gap-7 mt-2">
                    <TouchableOpacity onPress={() => decrease(id)} className="bg-white w-[20px] justify-center items-center   rounded-md">
                        <Text className="text-lg">-</Text>
                    </TouchableOpacity>
                    <Text className="text-base">{currentValue}</Text>
                    <TouchableOpacity onPress={() => increase(id)} className="bg-white w-[20px] justify-center items-center rounded-md">
                        <Text className="text-lg">+</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    );
}
