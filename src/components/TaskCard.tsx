import React from "react";

import {
  View,
  Text,
  TouchableOpacity,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

import { Task } from "../types/Task";

import { taskCardStyles } from "../styles/TaskCardStyles";

interface Props {
  task: Task;
  onToggle: () => void;
  onRemove: () => void;
  onSelect: () => void;
}

export default function TaskCard({
  task,
  onToggle,
  onRemove,
  onSelect,
}: Props) {
  return (
    <TouchableOpacity
      activeOpacity={0.9}
      onLongPress={onSelect}
    >
      <View
        style={[
          taskCardStyles.card,

          task.completed &&
            taskCardStyles.completedCard,

          task.selected &&
            taskCardStyles.selectedCard,
        ]}
      >
        <Text
          style={[
            taskCardStyles.text,

            task.completed &&
              taskCardStyles.completedText,
          ]}
        >
          {task.text}
        </Text>

        <View style={taskCardStyles.actions}>
          <TouchableOpacity onPress={onToggle}>
            <Ionicons
              name={
                task.completed
                  ? "checkmark-circle"
                  : "ellipse-outline"
              }
              size={28}
              color="green"
            />
          </TouchableOpacity>

          <TouchableOpacity onPress={onRemove}>
            <Ionicons
              name="trash"
              size={26}
              color="red"
            />
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
}