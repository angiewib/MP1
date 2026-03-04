import React, { useEffect, useState } from "react";
import { wordSets } from "../data/wordSets";
import {View, FlatList, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { members } from "../data/members";
import MemberCard from "../components/MemberCard";

const GameScreen = ( { navigation } ) => {
  const [selectedMemberId, setSelectedMemberId] = useState(null);
  const [wordSet, setWordSet] = useState(null);
  const [imposterIndex, setImposterIndex] = useState();

  useEffect(() => {
    const randomIndex = Math.floor(Math.random() * wordSets.length);
    const chosenSet = wordSets[randomIndex];
    
    setWordSet(chosenSet);
    setSelectedMemberId(null);
  }, []);


  const styles = StyleSheet.create({
    container: {
      flex: 1,
      padding: 12,
      backgroundColor: "#CFE0DA",
    },
    title: {
      fontSize: 30,
      fontFamily: "times",
      fontWeight: "bold",
    },
    button: {
      alignItems: "center",
      justifyContent: "center",
      borderRadius: 10,
      marginTop: 12,
    },
    buttonText: {
      fontFamily: "times",
      fontSize: 20,
      fontWeight: "bold",
      color: "#173142",
    },
});


  return (
    <View style={styles.container}>
    <Text style={styles.title}> Game Screen </Text>
      {(wordSet && <FlatList 
      data={members}
      numColumns={3}
      keyExtractor={(item) => item.id}
      renderItem={( {item, index} ) => (
        <MemberCard
        image={item.image}
        name={item.name}
        word={wordSet.words?.[index]}
        isSelected={selectedMemberId === item.id}
        onPress={() => setSelectedMemberId((prevId) => prevId === item.id ? null : item.id)}
        />
      )}
      />)}

      <TouchableOpacity 
  onPress={() => {
    if (selectedMemberId === null) return; // do nothing if none selected
    const selectedIndex = members.findIndex(m => m.id === selectedMemberId);
    navigation.navigate("ResultScreen", {
      selectedMemberId,
      imposterIndex: wordSet.imposterIndex,
      wordSet,
      selectedIndex,
    });
  }}
  style={styles.button} 
>
  <Text style={styles.buttonText}> 
    Finish Game
  </Text>
</TouchableOpacity>
  </View>
  );
};

export default GameScreen;
