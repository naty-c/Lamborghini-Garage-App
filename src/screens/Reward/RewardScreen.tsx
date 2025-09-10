import { Image, View, Text, Button } from "react-native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../../App";
import { useNavigation } from "@react-navigation/native";
import styles from "./RewardScreenStyle";
import theme from "../../styles/ThemeStyle";

type NavigationProp = NativeStackNavigationProp<RootStackParamList, "Reward">;

export default function RewardScreen() {
  const navigation = useNavigation<NavigationProp>();

  return (
    <View style={styles.container}>
      <Image
        source={require("../../assets/lamborghini-logo.png")}
        style={styles.logo}
      />
      <Text style={styles.title}>Congrats on your new Lamborghini! 🎉</Text>
      <Text style={styles.subtitle}>
        You just ignited the engine of your dreams.  
        May every ride be as fast as your ambitions  
        and as smooth as your journey ahead. Enjoy the ride! 🏎️ 💨
      </Text>
      <Text style={styles.extra}>
        Remember: a Lamborghini is not just a car,  
        it's a passport to adrenaline.
      </Text>

      <View style={styles.buttonContainer}>
          <Button 
            title="Go back"
            onPress={() => navigation.navigate("Garage")}
            color={theme.colors.primary}
            
          />
      </View>
    </View>
  );
}