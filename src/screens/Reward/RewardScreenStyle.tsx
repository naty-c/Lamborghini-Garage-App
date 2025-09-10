import { StyleSheet } from "react-native";
import theme from "../../styles/ThemeStyle";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: theme.colors.background
  },
  logo: {
    width: 180,
    height: 180,
    marginBottom: 30,
    resizeMode: "contain",
  },
  title: {
    fontSize: theme.fontSizes.title,
    fontWeight: theme.fontWeights.bold,
    textAlign: "center",
    color: theme.colors.primary
  },
  subtitle: {
    fontSize: theme.fontSizes.medium,
    fontWeight: theme.fontWeights.medium,
    textAlign: "center",
    marginVertical: 30,
    marginHorizontal: 6,
    color: theme.colors.accent
  },
  extra: {
    fontSize: theme.fontSizes.small,
    fontStyle: "italic",
    textAlign: "center",
    padding: 8,
    marginHorizontal: 6,
    color: theme.colors.background,
    opacity: 0.8,
    borderRadius: 6,
    backgroundColor: theme.colors.secondary
  },
  buttonContainer: {
    width: "50%",
    marginTop: 20
  }
});

export default styles;