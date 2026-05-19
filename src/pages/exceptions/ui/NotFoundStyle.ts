import { StyleSheet } from "react-native";
import Colors from "../../../features/theme/Colors";

const NotFoundStyle = StyleSheet.create({
    container: {
        alignItems: "center",
        justifyContent: "center"
    },
    title: {
        color: Colors.onPrimary,
        fontSize: 70.0,
    },
    subTitle: {
        color: Colors.onSecondary,
        fontSize: 20.0,
    },
});

export default NotFoundStyle;