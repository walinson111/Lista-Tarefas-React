import { Task } from "../types/Task";

export const initialState: Task[] = [];

type Action =
  | {
      type: "ADD_TASK";
      payload: string;
    }
  | {
      type: "TOGGLE_TASK";
      payload: string;
    }
  | {
      type: "REMOVE_TASK";
      payload: string;
    }
  | {
      type: "TOGGLE_SELECT";
      payload: string;
    }
  | {
      type: "REMOVE_SELECTED";
    };

export function taskReducer(
  state: Task[],
  action: Action
): Task[] {
  switch (action.type) {
    case "ADD_TASK":
      return [
        ...state,
        {
          id: Date.now().toString(),
          text: action.payload,
          completed: false,
          selected: false,
        },
      ];

    case "TOGGLE_TASK":
      return state.map((task) =>
        task.id === action.payload
          ? {
              ...task,
              completed: !task.completed,
            }
          : task
      );

    case "TOGGLE_SELECT":
      return state.map((task) =>
        task.id === action.payload
          ? {
              ...task,
              selected: !task.selected,
            }
          : task
      );

    case "REMOVE_TASK":
      return state.filter(
        (task) => task.id !== action.payload
      );

    case "REMOVE_SELECTED":
      return state.filter(
        (task) => !task.selected
      );

    default:
      return state;
  }
}