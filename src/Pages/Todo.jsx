import { useState } from "react";
import { v4 as uuidv4 } from "uuid";
import Formulaire from "../Components/Formulaire";
import Listes from "../Components/Listes";
import Completed from "../Components/Completed";
export default function Todo(){
    
  const [formData, setFormData] = useState({
    title: "",
    desc: "",
    isComplete: false,
  });

  const [taskList, setTaskList] = useState([]);

  function handleChange(event) {
    setFormData((previous) => ({
      ...previous,
      [event.target.name]: event.target.value,
    }));
  }

  function add(task) {
    const newTask = { ...task, id: uuidv4() };
    setTaskList((previous) => [...previous, newTask]);
    setFormData({ title: "", desc: "" });
  }

  function deleteTask(id) {
    const newList = taskList.filter((t) => t.id !== id);
    setTaskList(newList);
  }

  function complete(id) {
     const updated = taskList.map((task) => {
      if (task.id === id) {
        return { ...task, isComplete: true };
      }
      return task;
    });

    setTaskList(updated);
  }
  return(
      <>
      <Formulaire
        formData={formData}
        handleChange={handleChange}
        add={add}
      />
     <div className="b">
        <Listes
        taskList={taskList}
        deleteTask={deleteTask}
        complete={complete}
      />
      <Completed
        taskList={taskList}
        deleteTask={deleteTask}
        
      />
     </div>
    
    </>
  );
  
}