import { Tarea } from "./Tarea"

type Props = {  //variables a ocupar,  recibiendo desde Todo APP
    listaTareas :string []
    borrarTarea: (index:number) => void  //void, no retornara nada 
}

export const ListaTareas = ({listaTareas, borrarTarea}:Props) => { //props a enviar,
  return (
    <div className="taskList">
        {listaTareas.map((tarea,index) => ( //mapeando la lista, se usara tarea e indice
        <Tarea key={index} tarea={tarea} borrarTarea={()=>borrarTarea (index)}></Tarea> // enviando a Tarea con todo y props 
        )
        )}
    </div>
    
  )
}