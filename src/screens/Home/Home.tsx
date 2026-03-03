import React from "react";  
import { View, Text, StyleSheet } from "react-native";
import { StatusBar } from 'expo-status-bar';
import styles from "../Home/Style";
import { BatLogo } from "../../components/BatLogo/Batlogo";
import { BatTextInput } from "../../components/BatTextInput/BatTextInput";
import { BatButton } from "../../components/BatButton/BatButton";


export default function Home() {
    return (
        <View style={styles.appContainer}>
            <View style={styles.logoConteiner}>
                <BatLogo />
            </View>
            <View style={styles.inputConteiner}>
               
                <BatButton />
            </View>
            
            <Text>Hello, Home Screen!</Text>
            <Text>Open up App.tsx to start working on your app!</Text>
            <StatusBar style="light" />
        </View>
    )

}



