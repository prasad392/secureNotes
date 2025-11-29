import { Tabs } from "expo-router"
import {Ionicons} from "@expo/vector-icons";

const TabsLayout=()=>{
    return(
        <Tabs screenOptions={{headerShown:false}}>
            <Tabs.Screen
            name="home"
            options={{
                title:'Home',
                tabBarIcon: ()=> <Ionicons name="home" color={"#ffd60a"} size={28}/>
            }}
            />
            <Tabs.Screen
            name="notes"
            options={{
                title:'Notes',
                tabBarIcon: ()=> <Ionicons name="pencil" color={"#ffd60a"} size={28}/>
            }}
            />
            <Tabs.Screen
            name="profile"
            options={{
                title:'Profile',
                tabBarIcon: ()=> <Ionicons name="person" color={"#ffd60a"} size={28}/>
            }}
            />
        </Tabs>
    )
}

export default TabsLayout;