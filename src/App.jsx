import {useState} from 'react'

function App(){
  const [newItem, setNewItem] = useState("")
  const [todos, setTodos] = useState([])

  function handleSubmit(e){
    // console.log('im clicked')
    e.preventDefault()
    if(newItem.length===0) 
      return
    setTodos(currentTodos=>{
      return [
        ...currentTodos,
        {
          id:crypto.randomUUID(), title:newItem.trim(), completed:  false,
        }
      ]
    })
    // console.log(typeof crypto.randomUUID)
    // console.log(typeof crypto.randomUUID())
    setNewItem("")
  }
  function toggleTodo(id, completed){
    setTodos(currentTodos=>{
        return  currentTodos.map(todo=>{
          return todo.id===id?{...todo,completed:completed}:todo
        })
    })
  }
  function deleteTodo(id){
    setTodos(currentTodos=>{
      return currentTodos.filter(todo=>todo.id !== id)
    })
  }

  return(<>
  <form onSubmit={handleSubmit} className="formList">
    <div className="input">
      <label htmlFor="item">New Item</label>
      <input type="text" id="item"  
          value={newItem} onChange={e=>setNewItem(e.target.value)} />
    </div>
    <button className="btn">Add</button>
  </form>
  <h1>ToDoList</h1>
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
  </>);
}
export default App;