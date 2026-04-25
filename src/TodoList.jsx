function TodoList({todos, toggleTodo, deleteTodo}){
    return(
        <ul className="list">
            {todos.length===0 && "No Todos"}
            {
            todos.map(todo=>{
                return(
                <li style={{listStyleType:'none'}} id={todo.id}>
                <label>
                    <input type="checkbox" 
                        onChange={e=>toggleTodo(todo.id,e.target.checked)} 
                        checked={todo.completed}/>
                </label>
                {todo.completed
                            ? <del>{todo.title}</del> 
                            : <span>{todo.title}</span>}
                <button className="deleteBtn"  
                        onClick={()=>deleteTodo(todo.id)}>delete</button> 
                </li>
                )
            })
            }
            
        </ul>
    );
}

export default TodoList;