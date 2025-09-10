import { StyleSheet } from "react-native";
import theme from "../../styles/ThemeStyle";

const styles = StyleSheet.create({
    cardContainer: {
        flex: 1,
        width: "100%",
        height: "100%",
        overflow: "hidden",
        borderRadius: 8
    },
    logoContainer: {
        alignItems: "center",
        justifyContent: "center",
        width: "100%",
        height: 200
    },
    logoImage: {
        flex: 1,
        width: "65%",
        resizeMode: "contain"
    },
    carDetailsContainer: {
        alignItems: "center"
    },
    carBrand: {
        fontSize: theme.fontSizes.large,
        fontWeight: theme.fontWeights.regular,
        fontStyle: "italic",
        color: theme.colors.accent
    },
    carName: {
        fontSize: theme.fontSizes.subtitle,
        fontWeight: theme.fontWeights.bold,
        textAlign: "center",
        color: theme.colors.accent
    },
    carImage: {
        flex: 1,
        width: "100%",
        height: "100%",
        marginBottom: 10,
        resizeMode: "contain"
    },
    carPriceContainer: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-around",
        paddingBottom: 10,
        marginTop: 10
    },
    priceLabel: {
        fontSize: theme.fontSizes.subtitle,
        color: theme.colors.accent
    }
});

export default styles;