import { Plus } from "lucide-react";
import './Formulaire.css'
export default function Formulaire({formData,handleChange,add}){
    const iconSize =16
    return(
           <form className="form-container">
        <input
          type="text"
          name="title"
          placeholder="Enter task"
          onChange={handleChange}
          value={formData.title}
        />
        <input
          type="text"
          name="desc"
          placeholder="Enter task description"
          onChange={handleChange}
          value={formData.desc}
        />
        <button type="button" onClick={() => add(formData)}>
          <Plus color="white" size={iconSize} /> Ajouter
        </button>
      </form>
    )
}