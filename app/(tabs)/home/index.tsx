
import { useEffect, useState } from "react";
import { View, Text, TextInput, TouchableOpacity, FlatList, Alert } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { initDB, insertNote, getAllNotes, deleteNote } from '@/src/database/notesDB'
import { decryptText, encryptText } from "@/src/utils/encryption";


export default function Home() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [notes, setNotes] = useState<any[]>([]);

  useEffect(() => {
    initDB();
    loadNotes();
  }, []);

  const loadNotes = () => {
    getAllNotes(allNotes => {
      const decryptedNotes = allNotes.map(note => ({
        ...note,
        content: decryptText(note.content)
      }));
      setNotes(decryptedNotes);
    });
  };

  const handleAddNote = () => {
    if (!title || !content) {
      Alert.alert("Please enter title and content");
      return;
    }
    const encryptedContent = encryptText(content);
    insertNote(title, encryptedContent, () => {
      setTitle("");
      setContent("");
      loadNotes();
    });
  };

  const handleDeleteNote = (id: number) => {
    deleteNote(id, () => {
      loadNotes();
    });
  };

  return (
    <SafeAreaView className="flex-1 p-5 bg-gray-900">
      <Text className="text-white text-2xl mb-4">Secure Notes</Text>

      {/* Add Note */}
      <TextInput
        placeholder="Title"
        placeholderTextColor="#ccc"
        value={title}
        onChangeText={setTitle}
        className="border border-white rounded p-3 mb-3 text-white"
      />
      <TextInput
        placeholder="Content"
        placeholderTextColor="#ccc"
        value={content}
        onChangeText={setContent}
        multiline
        className="border border-white rounded p-3 mb-3 text-white h-24"
      />
      <TouchableOpacity
        className="bg-green-500 p-4 rounded mb-5"
        onPress={handleAddNote}
      >
        <Text className="text-black text-center text-lg">Add Note</Text>
      </TouchableOpacity>

      {/* List Notes */}
      <FlatList
        data={notes}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <View className="border border-gray-400 rounded p-3 mb-3 bg-gray-800">
            <Text className="text-white text-lg">{item.title}</Text>
            <Text className="text-gray-300">{item.content}</Text>
            <TouchableOpacity
              className="bg-red-500 p-2 rounded mt-2"
              onPress={() => handleDeleteNote(item.id)}
            >
              <Text className="text-white text-center">Delete</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </SafeAreaView>
  );
}
