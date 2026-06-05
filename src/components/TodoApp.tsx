import { useState } from "react"
import { ListaTareas } from "./ListaTareas"


export const TodoApp = () => {

    const [nuevaTarea, setNuevaTarea] = useState<string>('') //state para el value y onchange

    const [listaTareas, setListaTareas] = useState<string[]>([]) //state para agregar la lista de taras

    const handleAddTask =() =>{ //funcion agregar
        if (nuevaTarea.trim() === '') return // si esta vacio, se sale, si no...
        setListaTareas(tareasAnteriores => [...tareasAnteriores,nuevaTarea] ) //deja la tarea anterior, + la nueva tarea, es decir la que viende del input
        setNuevaTarea('') //y termina dejando vacio el input
    }

const handleBorrarTarea = (index:number) => {//borrar tarea  
  setListaTareas(tareasActuales  => tareasActuales.filter((_, i) => i !== index)) //si I, es diferente a index, devuelve todo lo demas
}

  return (
    <div>
        <h1>Lista de Tareas</h1>
        <div>
            <input type="text"
            value={nuevaTarea} //Lo que ese escriba , se guardara en nuevaTarea
            onChange={(e)=>setNuevaTarea(e.target.value)} //el contenido del input
            placeholder="Nueva Tarea"/>

            <button onClick={handleAddTask}>Agregar Tarea</button>
        </div>
        <ListaTareas listaTareas={listaTareas} borrarTarea={handleBorrarTarea}></ListaTareas> 
    </div>
                //llamando componente lista Tareas, y enviando props
  )
}
