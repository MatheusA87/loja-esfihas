import {
    Text,
    TouchableOpacity,
    View,
} from "react-native";

type FoodCardProps = {
    name: string;
    price: number;
    emoji: string;
    onAdd: () => void;
};

export default function FoodCard ({
    name,
    price,
    emoji,
    onAdd
}:FoodCardProps){
    return(
        <View className="mb-5 w-[48%] rounded-2xl bg-orange-50 p-4">
            <Text className="text-center text-4xl">
                {emoji}
            </Text>

            <Text className="mt-3 text-lg font-bold">
                {name}
            </Text>

            <Text className="mt-1 font-bold text-orange-500">
                R$ {price.toFixed(2).replace(".", ",")}
            </Text>
        <TouchableOpacity onPress={onAdd} className="bg-orange-500 rounded-xl py-3 mt-3">
            <Text className="text-center font-bold text-white">
                Adicionar
            </Text>
        </TouchableOpacity>
        </View>
    )
}