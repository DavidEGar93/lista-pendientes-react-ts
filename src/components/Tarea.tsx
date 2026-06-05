type TareaProps = {
    tarea: string
    borrarTarea: () => void  //variables, recibidas desde Lista tareas 
}

export const Tarea = ({tarea, borrarTarea}: TareaProps) => { 
return ( //retornara, la tarea y borrar tarea
    <div className="task"> 
        <span>{tarea}</span>
        <button onClick={borrarTarea}>Borrar</button>
    </div>

  )
}