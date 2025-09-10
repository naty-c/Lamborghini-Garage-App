import { StyleSheet } from "react-native";
import theme from "../../styles/ThemeStyle";

const styles =  StyleSheet.create({
    container: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        width: "100%",
        backgroundColor: theme.colors.background
    },
    cameraBox: {
        position: "relative",
        width: 350,
        height: "90%",
        overflow: "hidden",
        borderWidth: 2,
        borderRadius: 10,
        borderColor: theme.colors.accent
    },
    triangleCorner: {
        position: "absolute",
        width: 0,
        height: 0,
        borderStyle: "solid",
        borderTopWidth: 20,
        borderTopColor: theme.colors.accent,
        borderRightWidth: 20,
        borderRightColor: "transparent"
    },
    topRight: {
        top: 0,
        right: 0,
        transform: [{ rotate: "90deg" }]
    },
    bottomLeft: {
        bottom: 0,
        left: 0,
        transform: [{ rotate: "-90deg" }]
    },
    bottomRight: {
        bottom: 0,
        right: 0,
        transform: [{ rotate: "180deg" }]
    }
});

export default styles;