import { Stack } from "expo-router"

const NotesLayout=()=>{
    return(
        <Stack screenOptions={{headerShown:false}}>
            <Stack.Screen name="index" options={{title:'Notes'}}/>
        </Stack>
    )
}
export default NotesLayout;