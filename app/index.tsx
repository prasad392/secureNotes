
import { getUser, insertUser, initDB, getAllUsers } from "@/src/database/database";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import { Alert, StatusBar, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import AsyncStorage from'@react-native-async-storage/async-storage';

interface LoginType {
  email: string;
  password: string;
}

interface RegisterType {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export default function Index() {
  const [isRegister, setIsRegister] = useState(false);
  const [loginData, setLoginData] = useState<LoginType>({ email: "", password: "" });
  const [registerData, setRegisterData] = useState<RegisterType>({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  useEffect(() => {
    initDB();
  }, []);
  
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkLogin = async () => {
      const loggedIn = await AsyncStorage.getItem('isLoggedIn');
      if (loggedIn === 'true') {
        router.replace('/(tabs)/home');
      }
      setLoading(false);
    };
    checkLogin();
  }, []);
  if (loading) return <Text>Loading...</Text>;


  const handleLogin = async() => {
    const { email, password } = loginData;
    if (!email || !password) {
      Alert.alert("Please enter email and password");
      return;
    }
    getUser(email, async (user) => {
      if (user && user.password === password) {
        await AsyncStorage.setItem('isLoggedIn','true')
        router.replace('/(tabs)/home')
      } else {
        Alert.alert("Invalid email or password");
      }
    });
    setLoginData({
        email:'',
        password:''
      })
  };

  const handleRegister = async() => {
    const { name, email, password, confirmPassword } = registerData;
    if (!name || !email || !password || !confirmPassword) {
      Alert.alert("Please fill all fields");
      return;
    }
    if (password !== confirmPassword) {
      Alert.alert("Passwords do not match");
      return;
    }
    getUser(email, async(user) => {
      if (user) {
        Alert.alert("User already exists! Please login.");
      } else {
        await insertUser(name, email, password);
        await AsyncStorage.setItem('isLoggedIn','true')
        router.replace('/(tabs)/home')
      }
    });
    setRegisterData({
      name:'',
      password:'',
      confirmPassword:'',
      email:''
    })
  };

  return (
    <SafeAreaView className="screen-dark flex-1 p-5">
      <StatusBar barStyle={"light-content"} />

      {isRegister ? (
        <>
          {/* Register Fields */}
          <TextInput
            placeholder="Name"
            placeholderTextColor="#fff"
            className="border-2 border-white rounded-lg p-3 mb-3 text-white"
            value={registerData.name}
            onChangeText={(txt) => setRegisterData((prev) => ({ ...prev, name: txt }))}
          />
          <TextInput
            placeholder="Email"
            placeholderTextColor="#fff"
            className="border-2 border-white rounded-lg p-3 mb-3 text-white"
            value={registerData.email}
            onChangeText={(txt) => setRegisterData((prev) => ({ ...prev, email: txt }))}
          />
          <TextInput
            placeholder="Password"
            placeholderTextColor="#fff"
            secureTextEntry
            className="border-2 border-white rounded-lg p-3 mb-3 text-white"
            value={registerData.password}
            onChangeText={(txt) => setRegisterData((prev) => ({ ...prev, password: txt }))}
          />
          <TextInput
            placeholder="Confirm Password"
            placeholderTextColor="#fff"
            secureTextEntry
            className="border-2 border-white rounded-lg p-3 mb-3 text-white"
            value={registerData.confirmPassword}
            onChangeText={(txt) => setRegisterData((prev) => ({ ...prev, confirmPassword: txt }))}
          />

          <TouchableOpacity
            className="bg-green-400 p-4 rounded mb-3"
            onPress={handleRegister}
          >
            <Text className="text-black text-xl text-center">Register</Text>
          </TouchableOpacity>
        </>
      ) : (
        <>
          
          <TextInput
            placeholder="Email"
            placeholderTextColor="#fff"
            className="border-2 border-white rounded-lg p-3 mb-3 text-white"
            value={loginData.email}
            onChangeText={(txt) => setLoginData((prev) => ({ ...prev, email: txt }))}
          />
          <TextInput
            placeholder="Password"
            placeholderTextColor="#fff"
            secureTextEntry
            className="border-2 border-white rounded-lg p-3 mb-3 text-white"
            value={loginData.password}
            onChangeText={(txt) => setLoginData((prev) => ({ ...prev, password: txt }))}
          />

          <TouchableOpacity
            className="bg-amber-200 p-4 rounded mb-3"
            onPress={handleLogin}
          >
            <Text className="text-black text-xl text-center">Login</Text>
          </TouchableOpacity>
        </>
      )}

      {/* Switch Button */}
      <TouchableOpacity
        className="bg-blue-400 p-4 rounded"
        onPress={() => setIsRegister(!isRegister)}
      >
        <Text className="text-black text-xl text-center">
          {isRegister ? "Already have an account? Login" : "New User? Register"}
        </Text>
      </TouchableOpacity>
      <TouchableOpacity
      className="w-[80%] mx-auto h-[60px] rounded-lg mt-5 bg-blue-400 items-center justify-center"
      onPress={() => {
        
      getAllUsers(users => {
        const ids = users.map(u => u.id);
        console.log('All IDs:', ids);
        Alert.alert('IDs', ids.join(', '));
      });

      }}
    >
      <Text className="text-black text-2xl"> show All Users </Text>
    </TouchableOpacity>

    </SafeAreaView>
  );
}


 {/* <TouchableOpacity
      className="w-[80%] mx-auto h-[60px] rounded-lg mt-5 bg-blue-400 items-center justify-center"
      onPress={() => {
        
      getAllUsers(users => {
        const ids = users.map(u => u.id);
        console.log('All IDs:', ids);
        Alert.alert('IDs', ids.join(', '));
      });

      }}
    >
      <Text className="text-black text-2xl"> show All Users </Text>
    </TouchableOpacity>

    <TouchableOpacity
      className="w-[80%] mx-auto h-[60px] rounded-lg mt-5 bg-blue-400 items-center justify-center"
      onPress={() => {
        
      clearUsers();

      }}
    >
      <Text className="text-black text-2xl"> clear All Users </Text>
    </TouchableOpacity> */}