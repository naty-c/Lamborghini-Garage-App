import { View } from "react-native";
import styles from "./SeparatorStyle";

export default function Separator() {
    return (
        <View style={styles.separatorContainer}>
            <View style={styles.separator}></View>
        </View>
    );
}