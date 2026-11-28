import { useState } from "react";
import {
  Image,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import FoodCard from "../components/foodcard";
import { foods } from "../constants/foods";

const categories = [
  { id: "esfiha", name: "Esfiha", title: "Esfihas", emoji: "🍕" },
  { id: "bebida", name: "Bebida", title: "Bebidas", emoji: "🥤" },
] as const;

export default function HomeScreen() {
  const [cart, setCart] = useState<typeof foods>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [orderDone, setOrderDone] = useState(false);
  const [lastTotal, setLastTotal] = useState(0);
  // null = mostra todos os produtos
  const [selected, setSelected] = useState<string | null>(null);
  const [search, setSearch] = useState("");

  const total = cart.reduce((soma, food) => soma + food.price, 0);
  const formatPrice = (value: number) => value.toFixed(2).replace(".", ",");

  // Só os produtos da categoria escolhida (ou todos)
  // Tira acentos e maiúsculas: "Água" e "agua" ficam iguais na busca
  const normalize = (text: string) =>
    text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

  const visibleFoods = foods.filter(
    (food) =>
      (!selected || food.category === selected) &&
      normalize(food.name).includes(normalize(search.trim()))
  );

  const menuTitle =
    categories.find((c) => c.id === selected)?.title ?? "Cardápio";

  const closeCart = () => {
    setCartOpen(false);
    setOrderDone(false);
  };

  return (
    <View className="flex-1 bg-white">
      <ScrollView className="flex-1 px-5" showsVerticalScrollIndicator={false}>
        <View className="mb-6 mt-12">
          <Text className="text-4xl text-black font-bold">Loja-Esfihas</Text>

          <Text className="mt-1 text-[25px] font-bold">
            O que deseja comer hoje?
          </Text>
        </View>

        {/* Barra de pesquisa */}
        <View className="mt-2 flex-row items-center rounded-2xl bg-orange-50 px-4">
          <Text className="mr-2 text-lg">🔍</Text>

          <TextInput
            value={search}
            onChangeText={setSearch}
            placeholder="Buscar esfihas e bebidas"
            placeholderTextColor="#9ca3af"
            className="flex-1 py-3 text-base text-black"
          />

          {search.length > 0 && (
            <TouchableOpacity onPress={() => setSearch("")}>
              <Text className="text-lg font-bold text-orange-500">✕</Text>
            </TouchableOpacity>
          )}
        </View>

        <Text className="mb-4 mt-8 text-[22px] font-bold">Categorias</Text>

        <View className="flex-row justify-start">
          {categories.map((category) => {
            const active = selected === category.id;
            return (
              <TouchableOpacity
                key={category.id}
                // tocar de novo na categoria ativa volta a mostrar todos
                onPress={() => setSelected(active ? null : category.id)}
                className={`mr-4 w-[30%] items-center rounded-2xl py-4 ${
                  active ? "bg-orange-500" : "bg-orange-50"
                }`}
              >
                <Text className="mb-1 text-3xl">{category.emoji}</Text>
                <Text className={active ? "font-bold text-white" : "text-black"}>
                  {category.name}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <Text className="mb-4 mt-8 text-[22px] font-bold">{menuTitle}</Text>

        {visibleFoods.length === 0 && (
          <Text className="py-8 text-center text-base text-gray-400">
            Nenhum produto encontrado
          </Text>
        )}

        <View className="flex-row flex-wrap justify-between">
          {visibleFoods.map((food) => (
            <FoodCard
              key={food.id}
              name={food.name}
              price={food.price}
              image={food.image}
              onAdd={() => {
                setOrderDone(false);
                setCart((prev) => [...prev, food]);
              }}
            />
          ))}
        </View>

        {/* Espaço para o botão do carrinho não cobrir o último card */}
        <View className="h-28" />
      </ScrollView>

      {/* Janela do carrinho */}
      {cartOpen && (
        <View
          className="absolute bottom-0 left-0 right-0 z-40 rounded-t-3xl border-t border-orange-100 bg-white px-6 pb-24 pt-6"
          style={{ elevation: 10 }}
        >
          <View className="mb-4 flex-row items-center justify-between">
            <Text className="text-2xl font-bold text-black">Seu pedido</Text>

            <TouchableOpacity
              onPress={closeCart}
              className="h-9 w-9 items-center justify-center rounded-full bg-orange-50"
            >
              <Text className="text-lg font-bold text-orange-500">✕</Text>
            </TouchableOpacity>
          </View>

          {cart.length === 0 && !orderDone && (
            <Text className="py-8 text-center text-base text-gray-400">
              Seu carrinho está vazio
            </Text>
          )}

          {orderDone && (
            <View className="items-center py-6">
              <Text className="text-5xl">🎉</Text>
              <Text className="mt-3 text-xl font-bold text-black">
                Pedido realizado!
              </Text>
              <Text className="mt-1 text-center text-base text-gray-500">
                Total de R$ {formatPrice(lastTotal)}. Estamos preparando suas
                esfihas.
              </Text>

              <TouchableOpacity
                onPress={closeCart}
                className="mt-5 self-stretch rounded-xl bg-orange-500 py-3"
              >
                <Text className="text-center font-bold text-white">
                  Voltar ao cardápio
                </Text>
              </TouchableOpacity>
            </View>
          )}

          {cart.length > 0 && (
            <ScrollView className="max-h-64" showsVerticalScrollIndicator={false}>
              {cart.map((food, index) => (
                <View
                  key={index}
                  className="mb-3 flex-row items-center justify-between rounded-2xl bg-orange-50 p-3"
                >
                  <View className="flex-row items-center">
                    <Image
                      source={food.image}
                      className="h-12 w-12 rounded-xl"
                      resizeMode="cover"
                    />
                    <Text className="ml-3 text-base font-bold text-black">
                      {food.name}
                    </Text>
                  </View>

                  <View className="flex-row items-center">
                    <Text className="font-bold text-orange-500">
                      R$ {formatPrice(food.price)}
                    </Text>

                    <TouchableOpacity
                      onPress={() =>
                        setCart((prev) => prev.filter((_, i) => i !== index))
                      }
                      className="ml-3 h-8 w-8 items-center justify-center rounded-full bg-red-100"
                    >
                      <Text className="font-bold text-red-500">✕</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              ))}
            </ScrollView>
          )}

          {cart.length > 0 && (
            <View className="mt-2 border-t border-gray-200 pt-4">
              <View className="flex-row items-center justify-between">
                <Text className="text-base text-gray-500">Total</Text>
                <Text className="text-xl font-bold text-black">
                  R$ {formatPrice(total)}
                </Text>
              </View>

              <TouchableOpacity
                onPress={() => {
                  setLastTotal(total);
                  setCart([]);
                  setOrderDone(true);
                }}
                className="mt-4 rounded-xl bg-orange-500 py-3"
              >
                <Text className="text-center font-bold text-white">
                  Finalizar pedido
                </Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      )}

      {/* Botão flutuante do carrinho */}
      <TouchableOpacity
        onPress={() => (cartOpen ? closeCart() : setCartOpen(true))}
        className="absolute bottom-5 right-6 z-50 h-16 w-16 items-center justify-center rounded-full bg-orange-500 shadow-lg"
        style={{ elevation: 20 }}
      >
        <Text className="text-3xl">🛒</Text>

        {cart.length > 0 && (
          <View className="absolute -right-1 -top-1 h-6 min-w-6 items-center justify-center rounded-full bg-red-500">
            <Text className="text-base font-bold text-white">{cart.length}</Text>
          </View>
        )}
      </TouchableOpacity>
    </View>
  );
}