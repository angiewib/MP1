import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';


const StartScreen = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}> MDB IMPOSTER GAME </Text>
      <TouchableOpacity style = {styles.button} onPress={() => {
      navigation.navigate("GameScreen")}}>
        <Text style={styles.buttonText}> PLAY </Text>
      </TouchableOpacity>
    </View>
  );
};

export default StartScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#CFE0DA",
  },
  title: {
    fontFamily: "times",
    fontSize: 32,
    color: "#173142",
    fontWeight: "bold",
    fontStyle: "italic",
  },
  button: {
    backgroundColor: "#173142",
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 10,
    marginTop: 12,
  },
  buttonText: {
    color: "#CFE0DA",
    fontWeight: "bold",
    fontSize: 18,
    fontFamily: "times",
  },
});