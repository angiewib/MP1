import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import StartScreen from './src/screens/StartScreen';
import GameScreen from './src/screens/GameScreen';
import ResultScreen from './src/screens/ResultScreen';


const Stack = createNativeStackNavigator();

const App = () => {
    return (
            <NavigationContainer>
                <Stack.Navigator>
                    <Stack.Screen name="StartScreen" component={StartScreen} />
                    <Stack.Screen name="GameScreen" component={GameScreen} />
                    <Stack.Screen name="ResultScreen" component={ResultScreen} />
                </Stack.Navigator>
            </NavigationContainer>
    );
};

export default App;