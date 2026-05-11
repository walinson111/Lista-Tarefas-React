import { StyleSheet } from "react-native";

export const taskCardStyles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",

    padding: 16,

    borderRadius: 12,

    marginBottom: 12,

    flexDirection: "row",

    justifyContent: "space-between",

    alignItems: "center",

    elevation: 4,
  },

  completedCard: {
    backgroundColor: "#d4edda",
  },

  text: {
    fontSize: 16,

    width: "70%",
  },

  completedText: {
    textDecorationLine: "line-through",

    color: "#666",
  },

  actions: {
    flexDirection: "row",

    gap: 12,
  },

  selectedCard: {
    borderWidth: 2,
    borderColor: "#007bff",
},
});