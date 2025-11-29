import { Stack } from "expo-router";
import "./global.css"
export default function RootLayout() {
  return (
    <Stack screenOptions={{headerShown: false}}>
      <Stack.Screen name="(tabs)" options={{title:'Tabs'}}/>
      <Stack.Screen name="index" options={{title:"Login"}}/>
    </Stack>
  )
}
