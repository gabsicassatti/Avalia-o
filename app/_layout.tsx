import { Stack } from "expo-router";
import { GestureHandlerRootView } from "react-native-gesture-handler";

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{flex: 1}}>
    <Stack
    screenOptions={{
      headerStyle: {backgroundColor: "black"},
      headerTintColor: "#ffffffff",
      headerShown : true, // visivel ou nao
      headerTitleStyle: {
        fontWeight: 'bold'
      }
    }}
    
    >
    <Stack.Screen name="index" />
    <Stack.Screen name= "Imc/index" options={{title: "Calculadora de Imc", headerStyle: {backgroundColor: "green"}}}/>
    </Stack>

  </GestureHandlerRootView>
  )
}

