import { Text, View , FlatList, ActivityIndicator, Image, RefreshControl, TextInput, TouchableOpacity} from "react-native";
import {useEffect, useState} from "react";
import { router } from "expo-router";

import CartTile from "@/components/CartTile";
import { SafeAreaView } from "react-native-safe-area-context";


interface Product{
  id:number;
  title:string;
  image:string;
  price:number;
  rating:{
    rate:number;
  }
}

export default function HomePage() {

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError]= useState('');

  const getProducts = async () =>{
    try{
      setError('')

      const response = await fetch("https://fakestoreapi.com/products");

      const data= await response.json();
      setProducts(data);



    }

    catch{
      setError("error");
    } finally{
      setLoading(false);
      setRefreshing(false);
    }
  }


  useEffect(()=>{
    getProducts();
  },[]);


const filteredProducts = products.filter((item) =>
  item.title.toLowerCase().includes(search.toLowerCase())
);


if(loading){
  return (<View
  className="flex-1 justify-center items-center"
  >
    <ActivityIndicator size="large" color="#0000ff" />
  </View>)
}


if(error){
  return (<View>
    <Text>{error}</Text>
  </View>)
}


  return (

    <View className="flex-1 p-4">
      <FlatList
      
      data={products}
         keyExtractor={(item) => item.id.toString()}
        renderItem={({item})=>(
          <TouchableOpacity onPress={() => router.push("/product")}>
            <View className="flex-row items-center gap-4 mb-4">
            <Image source={{uri: item.image}} style={{width: 80, height: 80, borderRadius: 8}} />
            <View className="flex-1 justify-center">
              <Text className="font-semibold text-lg">{item.title}</Text>
              <Text className="text-base">${item.price}</Text>
              <Text className="text-sm">Rating: {item.rating.rate}</Text>
            </View>
          </View>
          </TouchableOpacity>
        )}/>


    </View>



 
  );
}
