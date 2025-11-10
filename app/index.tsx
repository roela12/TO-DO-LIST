import { StatusBar } from "expo-status-bar";
import { useEffect, useState } from "react";
import {
  Dimensions,
  FlatList,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { addTask, deleteTask, getTasks, initTasksTable } from "../db";

const { width, height } = Dimensions.get("window");

const index = () => {
  interface Task {
    id: number;
    localId: string;
    value: string;
  }

  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState<Task[]>([]);
  const [selectedItem, setSelectedItem] = useState("");
  const [modalVisible, setModalVisible] = useState(false);
  const [modal2Visible, setModal2Visible] = useState(false);

  const handleAddTask = async () => {
    if (task.trim() === "") {
      return;
    }
    await addTask(Date.now().toString(), task);
    await getTasks().then((tasks) => {
      setTasks(tasks);
    });
    setTask("");
  };

  const handleDeleteTask = async () => {
    await deleteTask(selectedItem);
    await getTasks().then((tasks) => {
      setTasks(tasks);
    });
    setModalVisible(false);
  };

  useEffect(() => {
    const bootstrap = async () => {
      await initTasksTable();
      await getTasks().then((tasks) => {
        setTasks(tasks);
      });
    };

    bootstrap();
  }, []);

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <View style={styles.titleContainer}>
        <Text style={styles.title}>LISTA DE TAREAS:</Text>
      </View>
      <View style={styles.addTaskContainer}>
        <TextInput
          style={styles.taskInput}
          placeholder="Agregar tarea"
          placeholderTextColor="white"
          onChangeText={(text) => setTask(text)}
          onSubmitEditing={handleAddTask}
          value={task}
        />
        <Pressable
          onPress={handleAddTask}
          style={({ pressed }) => [
            styles.inputPressable,
            pressed && styles.pressablePressed,
          ]}
        >
          <Text style={styles.pressableText}>+</Text>
        </Pressable>
      </View>
      <View style={styles.flatlistContainer}>
        <FlatList
          data={tasks}
          renderItem={({ item }) => (
            <View style={styles.flatlistContainer}>
              <Pressable
                onPress={() => {
                  setSelectedItem(item.localId);
                  setModal2Visible(true);
                }}
              >
                <Text style={styles.flatlistItem}>{item.value}</Text>
              </Pressable>
              <Pressable
                onPress={() => {
                  setSelectedItem(item.localId);
                  setModalVisible(true);
                }}
                style={({ pressed }) => [
                  styles.flatlistPressable,
                  pressed && styles.pressablePressed,
                ]}
              >
                <Text style={styles.pressableText}>x</Text>
              </Pressable>
            </View>
          )}
          keyExtractor={(item) => item.localId}
        />
      </View>
      <Modal
        animationType="fade"
        transparent={false}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalView}>
          <Text style={styles.modalText}>
            ¿Seguro que deseas eliminar esta tarea?
          </Text>
          <Pressable
            onPress={handleDeleteTask}
            style={({ pressed }) => [
              styles.modalPressable,
              { backgroundColor: "red" },
              pressed && styles.pressablePressed,
            ]}
          >
            <Text style={styles.pressableText}>Eliminar</Text>
          </Pressable>
          <Pressable
            onPress={() => setModalVisible(false)}
            style={({ pressed }) => [
              styles.modalPressable,
              { backgroundColor: "blue" },
              pressed && styles.pressablePressed,
            ]}
          >
            <Text style={styles.pressableText}>Cancelar</Text>
          </Pressable>
        </View>
      </Modal>
      <Modal
        animationType="fade"
        transparent={false}
        visible={modal2Visible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalView}>
          <Text style={styles.modalText}>
            {tasks.find((task) => task.localId === selectedItem)?.value}
          </Text>
          <Pressable
            onPress={() => setModal2Visible(false)}
            style={({ pressed }) => [
              styles.modalPressable,
              { backgroundColor: "blue" },
              pressed && styles.pressablePressed,
            ]}
          >
            <Text style={styles.pressableText}>Cerrar</Text>
          </Pressable>
        </View>
      </Modal>
    </View>
  );
};

export default index;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "black",
    alignItems: "center",
    paddingTop: 50,
  },
  titleContainer: {
    alignItems: "center",
    paddingVertical: 25,
  },
  title: {
    color: "white",
    fontSize: 30,
    fontWeight: "bold",
  },
  addTaskContainer: {
    alignItems: "center",
    flexDirection: "row",
    maxHeight: height * 0.05,
    marginBottom: 10,
  },
  taskInput: {
    color: "white",
    borderColor: "white",
    borderWidth: 1,
    borderRightWidth: 0,
    backgroundColor: "#1d1d1dff",
    borderTopLeftRadius: 10,
    borderBottomLeftRadius: 10,
    width: width * 0.7,
    height: height * 0.05,
    paddingLeft: 15,
  },
  inputPressable: {
    borderColor: "white",
    borderWidth: 1,
    backgroundColor: "green",
    borderTopRightRadius: 10,
    borderBottomRightRadius: 10,
    height: height * 0.05,
    width: width * 0.1,
    alignItems: "center",
    justifyContent: "center",
  },
  pressableText: {
    color: "white",
    fontSize: 25,
  },
  flatlistContainer: {
    maxHeight: height * 0.74,
    maxWidth: width * 0.95,
    flexDirection: "row",
    alignItems: "stretch",
    justifyContent: "space-between",
    marginVertical: 10,
  },
  flatlistItem: {
    width: width * 0.85,
    backgroundColor: "#1d1d1dff",
    borderTopLeftRadius: 10,
    borderBottomLeftRadius: 10,
    borderWidth: 1,
    borderRightWidth: 0,
    borderColor: "white",
    color: "white",
    fontSize: 17,
    paddingHorizontal: 15,
    paddingVertical: 10,
  },
  flatlistPressable: {
    borderColor: "white",
    borderWidth: 1,
    backgroundColor: "red",
    borderTopRightRadius: 10,
    borderBottomRightRadius: 10,
    width: width * 0.1,
    alignItems: "center",
    justifyContent: "center",
  },
  modalView: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(19, 19, 19, 0.9)",
  },
  modalText: {
    color: "white",
    fontSize: 25,
    textAlign: "center",
    margin: 10,
    fontWeight: "bold",
  },
  pressablePressed: {
    backgroundColor: "gray",
  },
  modalPressable: {
    marginTop: 10,
    borderColor: "white",
    borderWidth: 1,
    borderRadius: 10,
    height: height * 0.05,
    width: width * 0.3,
    alignItems: "center",
    justifyContent: "center",
  },
});
