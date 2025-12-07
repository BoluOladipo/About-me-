import { View, Text, Image, StyleSheet, ScrollView, Linking } from "react-native";
import { useEffect, useRef } from "react";
import { Animated } from "react-native";


export default function About() {
  const bounceAnim = useRef(new Animated.Value(0.8)).current;
const logo = require("../assets/Me/bolu.png");

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(bounceAnim, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(bounceAnim, {
          toValue: 0.9,
          duration: 800,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  const fullName = "Oladipo Boluwaduro"; 

  return (
    <ScrollView contentContainerStyle={styles.container}>

      <Animated.View style={{ transform: [{ scale: bounceAnim }] }}>
        <Image
source={logo} 
 style={styles.image}
        />
      </Animated.View>

     
      <Text style={styles.name}>{fullName}</Text>

      
      <Text style={styles.role}>
        Full Stack • Web • Mobile App Developer (React Native)
      </Text>

    
      <Text style={styles.about}>
        I am a passionate Full Stack Developer, Web Developer, and Mobile App
        Developer specializing in React Native. I build fast, responsive, and
        scalable applications for both web and mobile platforms. I love turning
        ideas into real products.
      </Text>

     
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Skills</Text>
        <Text style={styles.skill}>• React Native</Text>
        <Text style={styles.skill}>• React.js</Text>
        <Text style={styles.skill}>• JavaScript</Text>
        <Text style={styles.skill}>• Node.js</Text>
        <Text style={styles.skill}>• API Integration</Text>
        <Text style={styles.skill}>• UI/UX Design</Text>
        <Text style={styles.skill}>• Git & GitHub</Text>
        <Text style={styles.skill}>• E.T.C</Text>
      </View>

     
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Links</Text>

        <Text style={styles.link}
          onPress={() => Linking.openURL("https://github.com/BoluOladipo")}
        >
          🔗 GitHub
        </Text>

        <Text style={styles.link}
          onPress={() => Linking.openURL("https://bolu-portfolio.vercel.app")}
        >
          🌍 Portfolio
        </Text>
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    alignItems: "center",
    backgroundColor: "#fff",
  },

  image: {
    width: 140,
    height: 140,
    borderRadius: 70,
    marginTop: 20,
    marginBottom: 15,
  },

  name: {
    fontSize: 24,
    fontWeight: "bold",
  },

  role: {
    fontSize: 16,
    color: "gray",
    marginBottom: 15,
    textAlign: "center",
  },

  about: {
    textAlign: "center",
    fontSize: 15,
    lineHeight: 22,
    marginBottom: 20,
  },

  card: {
    width: "100%",
    backgroundColor: "#f2f2f2",
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 8,
  },

  skill: {
    fontSize: 15,
    marginBottom: 4,
  },

  link: {
    fontSize: 16,
    color: "#0a66c2",
    marginBottom: 10,
  },
});
