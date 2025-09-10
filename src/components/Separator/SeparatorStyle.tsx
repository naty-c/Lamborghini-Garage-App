import { StyleSheet } from "react-native";
import theme from "../../styles/ThemeStyle"

const styles = StyleSheet.create({
    separatorContainer: {
        alignItems: "center"
    },
    separator: {
        alignItems: "center",
        width: "80%",
        height: 1,
        marginVertical: 10,
        backgroundColor: theme.colors.secondary
    }
});

export default styles;