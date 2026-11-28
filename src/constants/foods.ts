import { ImageSourcePropType } from "react-native";

type Food = {
    id: number;
    name: string;
    price: number;
    image: ImageSourcePropType;
    category: "esfiha" | "bebida";
}
export const foods = [ 
{
    id: 1,
    name: "Esfiha de queijo",
    price: 2.00,
    image: require("../../assets/images/queijo.jpg"), 
    category: "esfiha"
},

{
    id: 2,
    name: "Esfiha de calabresa",
    price: 4.00,
    image: require("../../assets/images/calabresa.jpg"),
    category: "esfiha"
},


{
    id: 3,
    name: "Esfiha de frango",
    price: 4.00,
    image: require("../../assets/images/frango.jpg"),
    category: "esfiha"
},

{
    id: 4,
    name: "Água",
    price: 2.00,
    image: require("../../assets/images/agua.jpg"),
    category: "bebida"
},

{
    id: 5,
    name: "Refrigerante",
    price: 3.50,
    image: require("../../assets/images/coca.jpg"),
    category: "bebida"
},

{
    id: 6,
    name: "Suco",
    price: 4.00,
    image: require("../../assets/images/suco.jpg"),
    category: "bebida"
},


]