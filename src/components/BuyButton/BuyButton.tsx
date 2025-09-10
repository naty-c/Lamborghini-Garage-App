import { TouchableOpacity, View, Text } from "react-native";
import { AntDesign } from "@expo/vector-icons";
import styles from "./BuyButtonStyle";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../../App";
import { useNavigation } from "@react-navigation/native";

type NavigationProp = NativeStackNavigationProp<RootStackParamList, "Reward">;

export default function BuyButton() {
    const navigation = useNavigation<NavigationProp>();

    return (
        <View style={styles.buyButtonContainer}>
            <TouchableOpacity 
                style={styles.buyButton}
                onPress={() => navigation.navigate("Reward")}
                >
                <AntDesign 
                name="shoppingcart"
                size={24}
                color="white"
                style={styles.icon}
                />
                <Text style={styles.buyButtonText}>Buy Me</Text>
            </TouchableOpacity>
        </View>
    );
}