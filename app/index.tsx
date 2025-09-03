import { Link } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { Text, View } from "react-native";

export default function Imc() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >

      <StatusBar style='light'/>
      <Text>Edit app/index.tsx to edit this screen.</Text>
      <Link href="/Imc"> Ir a Calculadora de Imc</Link>
    </View>
  );
}
