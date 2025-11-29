
import { getAllNotes } from "@/src/database/notesDB";
import { decryptText } from "@/src/utils/encryption";
import { useEffect, useState } from "react";
import { View, Text, FlatList } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";


export default function Notes() {
  return (
    <SafeAreaView className="flex-1 p-5 bg-gray-900">
      <Text className="text-white text-2xl mb-4">All Notes</Text>
    </SafeAreaView>
  );
}
