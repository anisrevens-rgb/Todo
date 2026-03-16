import { Trash } from "lucide-react";
import { CheckCircle } from "lucide-react";
import './Listes.css'
export default function Listes({taskList  ,deleteTask, complete}){
const iconSize =12
  return (
    <div className="list-container">

      <h2>To do</h2>

      <ul>
    {taskList
     .filter((task) => !task.isComplete)
    .map((task) => (
            <li key={task.id}>

              <p>{task.title}</p>
              <p>{task.desc}</p>

              <button onClick={() => deleteTask(task.id)}>
                <Trash size={iconSize} color="white" />
                Delete
              </button>

              <button onClick={() => complete(task.id)}>
                <CheckCircle size={iconSize} color="white" />
                Complete
              </button>

            </li>
           ))}
 </ul>
 </div>
  );

}