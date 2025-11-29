import { Stack } from "expo-router"

const HomeLayout=()=>{
    return(
        <Stack screenOptions={{headerShown:false}}>
            <Stack.Screen name="index" options={{title:'Home'}}/>
        </Stack>
    )
}
export default HomeLayout;