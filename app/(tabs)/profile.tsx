import { View, Text, StatusBar, TouchableOpacity, TextInput, Alert, FlatList } from 'react-native'
import React, { useEffect, useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { router } from 'expo-router'
import { getAllUsers, initDB, insertUser } from '@/src/database/simpleDB'


interface userItem{
  name: string;
  age: number;
}

const Profile = () => {
  const [userdata,setUserdata] = useState<userItem>({
    name:'',
    age:0
  })
const [users, setUsers] = useState<userItem[]>([]);
  const handleLogOut=async()=>{
    await AsyncStorage.setItem('isLoggedIn','false')
    router.replace('/')
  }
  useEffect(()=>{
    initDB();
    loadUsers()
  },[])

  const handleAdduser=()=>{
    const {name,age} = userdata;
    if(!name.trim() || !age){
      Alert.alert("feilds are required")
      return;
    }
    insertUser(name,age,()=>{
      Alert.alert("successful addedd")
      setUserdata({name:'',age:0})
    })
  }
  const loadUsers=()=>{
    getAllUsers(allUsers=>setUsers(allUsers))
  }
  return (
    <SafeAreaView className='screen-dark flex-1'>
      <StatusBar barStyle={'light-content'}/>
      <View>
        <TouchableOpacity
        className='w-[90%] border-2 border-white h-[60px] items-center justify-center rounded-lg mx-auto mt-5'
        onPress={()=>{
          handleLogOut()
        }}
        >
          <Text className='text-light text-2xl'> Logout </Text>
        </TouchableOpacity>
          <TextInput
          placeholder="name"
          placeholderTextColor="#ccc"
          value={userdata.name}
          onChangeText={(txt)=>setUserdata(prev=>({...prev,name:txt}))}
          className="border border-white rounded p-3 my-5 text-white w-[90%] mx-auto"
          />
          <TextInput
          placeholder="age"
          placeholderTextColor="#ccc"
          value={userdata.age === 0 ? '' : String(userdata.age)}
          onChangeText={(txt)=>setUserdata(prev=>({...prev,age:Number(txt)}))}
          className="border border-white rounded p-3 my-5 text-white w-[90%] mx-auto"
          />
          <TouchableOpacity
            className='w-[90%] border-2 border-white h-[60px] items-center justify-center rounded-lg mx-auto mt-5 bg-sky-300'
            onPress={()=>{
              handleAdduser()
            }}
            >
            <Text className='text-dark text-2xl'> Add user </Text>
          </TouchableOpacity>
      </View>
      {/* <FlatList/> */}
    </SafeAreaView>
  )
}

export default Profile