import { Trash } from "lucide-react";
import './Completed.css'
export default function Completed({taskList ,deleteTask}){
   const iconSize =14
   return(
        <div className="container">

      <h2>Completed</h2>

      <ul>

        {taskList
          .filter((task) => task.isComplete)
          .map((task) => (

            <li key={task.id}>

              <p>{task.title}</p>
              <p>{task.desc}</p>

              <button onClick={() => deleteTask(task.id)}>
                <Trash size={iconSize} color="white" />
                Delete
              </button>

            </li>

          ))}

      </ul>

    </div>

   )

}