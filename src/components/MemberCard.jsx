import React from 'react';
import { View, Image, Text, StyleSheet, TouchableOpacity } from 'react-native';


const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 12,
    paddingTop: 50,
  },

  card: {
    width: "100%",              // 3 columns evenly spaced
    marginBottom: 16,          // space between rows
    padding: 12,
    borderWidth: 3,
    borderColor: "#236476",
    borderRadius: 10,
    alignItems: "center",
    backgroundColor: "white",
  },

  selectedCard: {
    backgroundColor: "#fdecea",
    borderColor: "#91241f",
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },

  image: {
    width: 95,
    height: 95,
    borderRadius: 12,
    marginBottom: 8,
  },

  name: {
    fontWeight: "bold",
    marginBottom: 4,
    fontFamily: "times",
    textAlign: "center",
  },

  word: {
    fontSize: 16,
    fontFamily: "times",
    color: "#555",
    textAlign: "center",
  },
  selectedWord: {
    color: "#91241f",
    fontWeight: "bold",
  },
});


const MemberCard = ({ image, name, word, isSelected, onPress }) => {
  return (
    <TouchableOpacity onPress={onPress}>
        <View style={[styles.card, isSelected && styles.selectedCard]}> 
          <Image source={image} style={styles.image}></Image>
          <Text style={styles.name}> {name} </Text>
          <Text style={[styles.word, isSelected && styles.selectedWord]}> {word} </Text>
        </View>
    </TouchableOpacity>

  )
}

export default MemberCard