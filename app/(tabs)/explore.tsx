import { useCartStore } from "@/store/cartStore";
import {Text, View, FlatList} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import CartTile from "@/components/CartTile";

export default function Explore(){
  const cartProducts = useCartStore((state) => state.cart);
  const totalAmount = cartProducts.reduce((sum, item) => sum + item.price * item.quantity, 0); 

  return (
    <SafeAreaView className="flex-1">
      <Text> Cart </Text>
      <View className="flex-1">
        <FlatList
          data={cartProducts}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({item}) => (
            <CartTile
              id={item.id}
              productName={item.name}
              imagePath={item.image}
              price={item.price}
              currentValue={item.quantity}
            />
          )}
          contentContainerStyle={{padding: 8}}
        />
      </View>
      <Text className="w-full h-[30px] text-lg font-semibold px-2">
        Total: ${totalAmount.toFixed(2)}
      </Text>
    </SafeAreaView>
  );
}