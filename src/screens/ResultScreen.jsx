import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { members } from "../data/members";

const ResultScreen = ({ route, navigation }) => {
  const { imposterIndex, wordSet, selectedIndex } = route.params;

  const realImposter = members[imposterIndex];
  const imposterWord = wordSet.words[imposterIndex];
  const isCorrect = selectedIndex === imposterIndex;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{isCorrect ? "Correct!" : "Incorrect."}</Text>
      <Text style={styles.info}>Real Imposter: {realImposter.name}</Text>
      <Text style={styles.info}>Odd Word: {imposterWord}</Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate("GameScreen")}
      >
        <Text style={styles.buttonText}> Play Again</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate("StartScreen")}
      >
        <Text style={styles.buttonText}> Go Home</Text>
      </TouchableOpacity>
    </View>
  );
};

export default ResultScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: "#CFE0DA",
  },
  title: {
    fontSize: 50,
    fontFamily: "times",
    fontWeight: "bold",
    marginBottom: 30,
    color: "#236476",
  },
  info: {
    fontSize: 20,
    fontFamily: "times",
    marginBottom: 10,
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
