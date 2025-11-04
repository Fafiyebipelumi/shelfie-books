import { StyleSheet, Text, View, Image } from "react-native";
import { Link } from "expo-router";

const HomeScreen = () => {
  return (
    <View style={styles.container}>
      <Image style={{width: 100, height: 100}} source={{uri: '../assets/images/icon.png'}} />
      <Text style={styles.text}>Welcome to the Home Screen</Text>

      <Text style={{marginTop: 10, marginBottom: 30}}>Reading List App</Text>

      <Link href="/explore" style={{marginBottom: 10}}>
        <Text style={{color: 'blue'}}>Go to Explore</Text>
      </Link>

      <Link href="/settings">
        <Text style={{color: 'blue'}}>Go to Settings</Text>
      </Link>
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create(                                                                                                                                                                                                                                                                                                                                                                                                  {
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
  },
  text: {
    fontSize: 25,
    color: '#333',
  },
}); 