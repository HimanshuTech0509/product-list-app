import { Text, View } from "react-native";
import { FlatList } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import ProductTile from "@/components/ProductTile";
import { useProductStore } from "@/store/cartStore";

export default function HomePage() {
  const products = useProductStore((state) => state.allProducts);
  return (
    <SafeAreaView>
      <View className="w-full bg-green-800 h-[50px] flex flex-row  items-center justify-start pl-5">
        <Text className="font-semibold text-black text-2xl">
          Productsdd
        </Text>
      </View>
      <FlatList
        data={products}
        numColumns={2}
        keyExtractor={(item)=>item.id.toString()}
        renderItem={({item})=>(
          <ProductTile
          id={item.id}
          productName={item.name}
          imagePath={item.image}
          price={item.price}
          currentValue={item.quantity}
          
          />
        )}

        contentContainerStyle={
          {padding:8}
        }
      >

      </FlatList>
    </SafeAreaView>
  );
}
