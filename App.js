import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, Text, View, TextInput, Button, FlatList } from 'react-native';

export default function App() {
  
  const [item, setItem] = useState("");
  const [list, setList] = useState([]);

  const addItem = () => {
    if (item.trim() === "") return;
    const newItem = {id: Date.now().toString(),  name: item};
    setList((prev) => [newItem, ...prev]);
    setItem("");

  };
  const clearList = () => {
    setList([]);
  };

  return (
    <View style={styles.container}>
      <View style={styles.inner}>
        <Text style={styles.title}>Shopping List</Text>
        <TextInput
          style={styles.input}
          placeholder='Add item'
          value={item}
          onChangeText={setItem}
        />
      
        <View style={{flex: 0, flexDirection: 'row',
          alignItems: 'center', justifyContent: 'space-around', marginBottom: 16,}}>
            <View style={{marginHorizontal: 10}}>
              <Button title="Add" onPress={addItem}/>
            </View>  
            <View style={{marginHorizontal: 10}}>
              <Button title="Clear" onPress={clearList}/>
            </View>
        </View>
        <FlatList
          style={styles.list}
          data={list}
          keyExtractor={(item) => item.id}
          renderItem={({item})=> (
            <Text style={styles.listItem}>{item.name}</Text>
          )}
          ListEmptyComponent={<Text style={styles.empty}>No items.</Text>}
          contentContainerStyle={{
            alignItems: "center"
          }}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    backgroundColor: "#fff",
  },
  title: {
    textAlign: "center",
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: "#000",
    borderRadius: 5,
    paddingHorizontal: 10,
    marginBottom: 10,
    width: "70%",
    height: 40,
  },
  buttonsRow: {
    flexDirection: "row",
    marginBottom: 20,
  },
  listItem: {
    paddingVertical: 7,
    fontSize: 16,
    textAlign: "center",
  },
  empty: {
    color: "#777",
    textAlign: "center",
    marginTop: 10,
  },
  inner: {
    justifyContent: "center",
    alignItems: "center",
  },
  list: {
    width: "80%",
    maxHeight: 260,
    marginTop: 20,
    alignSelf: "center",
  },
});
