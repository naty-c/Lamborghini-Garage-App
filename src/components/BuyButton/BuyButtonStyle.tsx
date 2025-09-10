import { StyleSheet} from "react-native";
import theme from "../../styles/ThemeStyle";

const styles = StyleSheet.create({
    buyButtonContainer: {
        alignItems: "center",
        justifyContent: "center",
        width: "80%",
        padding: 10,
        alignSelf: "center",
        borderRadius: 8,
        backgroundColor: theme.colors.secondary
    },
    buyButton: {
        flexDirection: "row",
        alignItems: "center"
    },
    icon: {
        marginRight: 10
    },
    buyButtonText: {
        fontWeight: theme.fontWeights.bold,
        fontStyle: "italic",
        color: theme.colors.accent
    }
});

export default styles;