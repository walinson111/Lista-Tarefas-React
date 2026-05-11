import React, {
  useReducer,
  useState,
  useEffect,
} from "react";

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  Alert,
} from "react-native";

import Header from "../components/Header";

import TaskCard from "../components/TaskCard";

import {
  taskReducer,
  initialState,
} from "../reducers/taskReducer";

import { homeStyles } from "../styles/HomeStyles";

export default function HomeScreen() {
  const [tasks, dispatch] = useReducer(
    taskReducer,
    initialState
  );

  const [taskText, setTaskText] =
    useState<string>("");

  useEffect(() => {
    console.log("Lista atualizada:", tasks);
  }, [tasks]);

  function addTask(): void {
    if (!taskText.trim()) return;

    dispatch({
      type: "ADD_TASK",
      payload: taskText,
    });

    setTaskText("");
  }

  function confirmRemoveTask(id: string) {
    Alert.alert(
      "Excluir tarefa",
      "Deseja realmente excluir esta tarefa?",
      [
        {
          text: "Cancelar",
          style: "cancel",
        },
        {
          text: "Excluir",
          style: "destructive",
          onPress: () =>
          dispatch({
            type: "REMOVE_TASK",
            payload: id,
            }),
        },
      ]
    );
  }

  function confirmRemoveSelected() {
  const selectedTasks = tasks.filter(
    (task) => task.selected
  );

  if (selectedTasks.length === 0) {
    Alert.alert(
      "Nenhuma tarefa",
      "Selecione tarefas segurando o card."
    );

    return;
  }

  Alert.alert(
    "Excluir tarefas",
    `Deseja excluir ${selectedTasks.length} tarefas?`,
    [
      {
        text: "Cancelar",
        style: "cancel",
      },
      {
        text: "Excluir",
        style: "destructive",
        onPress: () =>
          dispatch({
            type: "REMOVE_SELECTED",
          }),
      },
    ]
  );
  }

  return (
    <View style={homeStyles.container}>
      <Header />

      <Text style={homeStyles.counter}>
        Total de tarefas: {tasks.length}
      </Text>
      
      <View style={homeStyles.inputContainer}>
        <TextInput
          style={homeStyles.input}
          placeholder="Digite uma tarefa"
          value={taskText}
          onChangeText={setTaskText}
        />

        <TouchableOpacity
          style={homeStyles.button}
          onPress={addTask}
        >
          <Text style={homeStyles.buttonText}>
            Adicionar
          </Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TaskCard
            task={item}
            onToggle={() =>
            dispatch({
              type: "TOGGLE_TASK",
              payload: item.id,
            })
            }
            onSelect={() =>
              dispatch({
              type: "TOGGLE_SELECT",
              payload: item.id,
              })
            }
            onRemove={() =>
              confirmRemoveTask(item.id)
            }
          />
        )}
      />
    </View>
  );
}