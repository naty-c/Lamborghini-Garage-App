import { useEffect, useState } from "react";
import { View, Image, Text, Button } from "react-native";
import { CarModel } from "./CardViewProps";
import { CAR_ASSETS_BASE_URL } from "../../constants/car"
import { loadCarData, handlePreviousCar, handleNextCar } from "./CardViewActions";
import Separator from "../Separator/Separator";
import BuyButton from "../BuyButton/BuyButton";
import styles from "./CardViewStyle";
import theme from "../../styles/ThemeStyle";

export default function CardView() {
    const [carData, setCarData] = useState<CarModel | null>(null);

    useEffect(() => {
        (async () => {
            await loadCarData(2, setCarData);
        })();
    }, []);

    const renderLogo = () => (
        <View style={styles.logoContainer}>
            <Image 
            style={styles.logoImage} 
            source={require("../../assets/lamborghini-logo.png")} 
            />
        </View>
    );

    const renderCarDetails = () => (
        <View style={styles.carDetailsContainer}>
            <Text style={styles.carBrand}>Lamborghini</Text>
            <Text style={styles.carName}>{carData?.carName}</Text>
        </View>
    );

    const renderCarImage = () => (
        <Image 
            style={styles.carImage} 
            source={{
                uri: `${CAR_ASSETS_BASE_URL}${carData?.id}.png`
            }}
        />
    );

    const renderPriceControls = () => (
        <View style={styles.carPriceContainer}>
            <Button 
            title="<"
            color={theme.colors.secondary}
            onPress={() => handlePreviousCar(carData, setCarData)}
            />
            <Text style={styles.priceLabel}> {carData?.price}</Text>
            <Button 
            title=">"
            color={theme.colors.secondary}
            onPress={() => handleNextCar(carData, setCarData)}
            />
        </View>
    );

    return (
        <View style={styles.cardContainer}>
            {renderLogo()}

            <Separator />
                {renderCarDetails()}
                {renderCarImage()}
            <Separator />

            <BuyButton />
            {renderPriceControls()}
        </View>
    );
}