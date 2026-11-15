import { useState } from "react";
import {
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import FoodCard from "../components/foodcard";
import { foods } from "../constants/foods";
export default function HomeScreen() {
  const [cart, setCart] = useState<typeof foods[0][]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  console.log(cart);
  console.log(cartOpen);
  return (
    <View className="flex-1 bg-white">
    <ScrollView
      className="flex-1 px-5"
      showsVerticalScrollIndicator={false}
    >
      <View className="mb-6 mt-12">
        <Text className="text-4xl text-black font-bold">
          Loja-Esfihas
        </Text>

        <Text className="mt-1 text-[25px] font-bold">
          O que deseja comer hoje?
        </Text>
      </View>

      <View className="rounded-3xl bg-orange-50 p-6">
        <Text className="text-[13px] font-bold text-black">
          OFERTA ESPECIAL
        </Text>

        <Text className="mt-2 text-2xl font-bold text-black">
          Esfiha + Bebida
        </Text>

        <Text className="mt-2 text-base text-black">
          Uma combinação perfeita para seu pedido.
        </Text>

        <TouchableOpacity className="mt-5 self-start rounded-xl bg-orange-500 px-5 py-3">
          <Text className="font-bold text-white">
            Peça agora
          </Text>
        </TouchableOpacity>
      </View>

      <Text className="mb-4 mt-8 text-[22px] font-bold">
        Categorias
      </Text>

      <View className="flex-row justify-start">
        <TouchableOpacity className="w-[30%] items-center rounded-2xl bg-orange-50 py-4 mr-4">
          <Text className="mb-1 text-3xl">🍕</Text>
          <Text>Esfiha</Text>
        </TouchableOpacity>

        <TouchableOpacity className="w-[30%] items-center rounded-2xl bg-orange-50 py-4">
          <Text className="mb-1 text-3xl">🥤</Text>
          <Text>Bebida</Text>
        </TouchableOpacity>
      </View>

      <Text className="mb-4 mt-8 text-[22px] font-bold">
        Cardápio
      </Text>

      <View className="flex-row flex-wrap justify-between">
        {foods.map((food) => (
          <FoodCard
           key={food.id}
           name={food.name}
           price={food.price}
           emoji={food.emoji}
           onAdd={() => {
            setCart(prev => [...prev, food]);
           }}
           />
        ))} 
      </View>
    </ScrollView>

       {cartOpen && (
          <View className="absolute bottom-0 left-0 right-0 bg-white rounded-t-3xl p-6 shadow-lg z-40" style={{ elevation: 10 }}>
            <Text className="text-xl font-bold">
              Seu pedido
            </Text>
            {cart.map((food, index) => (
              <Text key={index} className="text-xs font-bold text-black"> { food.name }
              </Text>
            ))}
          </View>
        )
      }

      <TouchableOpacity onPress={() => setCartOpen(!cartOpen)}  className="absolute bottom-5 right-6 h-16 w-16 items-center justify-center rounded-full bg-orange-500 shadow-lg z-50" style={{ elevation: 20 }}>
        <Text className="text-3xl">
          🛒
        </Text>
        {cart.length> 0 && (
      <View className="absolute -right-1 -top-1 h-6 min-w-6 items-center justify-center rounded-full bg-red-500">
        <Text className="text-base font-bold text-white"> { cart.length } </Text>
      </View>
        )}
      </TouchableOpacity>
    </View>
  );
}