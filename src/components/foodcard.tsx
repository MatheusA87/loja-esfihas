import {
    Image,
    ImageSourcePropType,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

type FoodCardProps = {
    name: string;
    price: number;
    image: ImageSourcePropType;
    onAdd: () => void;
};

export default function FoodCard ({
    name,
    price,
    image,
    onAdd
}:FoodCardProps){
    return(
        <View className="mb-5 w-[48%] rounded-2xl bg-orange-50 p-3">
            <View
                className="w-full overflow-hidden rounded-xl bg-white"
                style={{ aspectRatio: 4 / 3 }}
            >
                <Image
                    source={image}
                    className="h-full w-full"
                    resizeMode="cover"
                />
            </View>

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