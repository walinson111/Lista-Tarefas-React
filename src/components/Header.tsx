import React from "react";

import {
  View,
  Text,
  Image,
} from "react-native";

import { headerStyles } from "../styles/HeaderStyles";

export default function Header() {
  return (
    <View style={headerStyles.container}>
      <Image
        source={require("../../assets/todo-icon.png")}
        style={headerStyles.image}
      />

      <Text style={headerStyles.title}>
        Lista de Tarefas
      </Text>
    </View>
  );
}