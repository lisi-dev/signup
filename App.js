import React , { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator
} from "react-native";

const API_URL = "http://192.168.0.135/myapp/signup.php";

export default function SignupScreen() {

  const [name,setName] = useState("");
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");

  const [loading, setLoading] = useState(false);

  const signup = async () => {
    if (name === "" || email === "" || password === "") {
      alert("Ploteso te gjitha fushat");
      return;
    }

    setLoading(true);

    try{
      const response = await fetch(API_URL,{
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name: name,
          email: email,
          password: password
        })
      });

      const result = await response.json();

      alert(result.message);

      if(result.success){
        setName("");
        setEmail("");
        setPassword("");
      }
    } catch (error) {
      alert("Nuk mund te lidhet me serverin");
    }

    setLoading(false);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Create Account</Text>

      <TextInput
      style={styles.input}
      placeholder="Full Name"
      value={name}
      onChangeText={setName}
      />

      <TextInput
      style={styles.input}
      placeholder="Email"
      value={email}
      onChangeText={setEmail}
      />

      <TextInput
      style={styles.input}
      placeholder="Password"
      value={password}
      onChangeText={setPassword}
      secureTextEntry={true}
      />

      <TouchableOpacity style={styles.button} onPress={signup}>
        {loading ? (<ActivityIndicator color="#fff" />) : (<Text style={styles.buttonText}>Sign Up</Text>)}
      </TouchableOpacity>
    </View>
  );
}

 const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0f172a",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },

  card: {
    width: "100%",
    backgroundColor: "#1e293b",
    borderRadius: 25,
    padding: 25,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 10,
    },
    shadowOpacity: 0.25,
    shadowRadius: 20,
    elevation: 10,
  },

  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#fff",
    textAlign: "center",
    marginBottom: 8,
  },

  subtitle: {
    fontSize: 15,
    color: "#94a3b8",
    textAlign: "center",
    marginBottom: 30,
  },

  input: {
    backgroundColor: "#334155",
    color: "#fff",
    borderRadius: 15,
    paddingHorizontal: 18,
    paddingVertical: 16,
    fontSize: 16,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: "#475569",
  },

  button: {
    backgroundColor: "#3b82f6",
    paddingVertical: 16,
    borderRadius: 15,
    alignItems: "center",
    marginTop: 10,
    shadowColor: "#3b82f6",
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 8,
  },

  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },

  footerText: {
    color: "#94a3b8",
    textAlign: "center",
    marginTop: 20,
    fontSize: 14,
  },
});