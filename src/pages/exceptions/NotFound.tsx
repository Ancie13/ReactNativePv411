import { Text, View } from "react-native";
import NotFoundStyle from "./ui/NotFoundStyle";

export default function NotFound() {

    return <View style={NotFoundStyle.container}>
        <Text style={NotFoundStyle.title}>404</Text>
        <Text style={NotFoundStyle.subTitle}>Not Found</Text>
    </View>;
};