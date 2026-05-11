import { StyleSheet } from "react-native";

export const homeStyles = StyleSheet.create({
  container: {
    flex: 1,

    backgroundColor: "#f2f2f2",

    padding: 20,

    paddingTop: 60,
  },

  counter: {
    fontSize: 18,

    fontWeight: "bold",

    marginBottom: 15,
  },

  inputContainer: {
    flexDirection: "row",

    marginBottom: 20,

    gap: 10,
  },

  input: {
    flex: 1,

    backgroundColor: "#fff",

    borderRadius: 10,

    paddingHorizontal: 15,

    fontSize: 16,
  },

  button: {
    backgroundColor: "#007bff",

    paddingHorizontal: 20,

    justifyContent: "center",

    borderRadius: 10,
  },

  buttonText: {
    color: "#fff",

    fontWeight: "bold",
  },

  deleteSelectedButton: {
    backgroundColor: "#dc3545",

    padding: 12,

    borderRadius: 10,

    alignItems: "center",

    marginBottom: 15,
  },

  deleteSelectedText: {
    color: "#fff",

    fontWeight: "bold",
  },
});