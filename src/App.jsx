import {useState} from 'react'
import FormHandler from './FormHandler'
import TodoList from './TodoList'
function App(){
  const [todos, setTodos] = useState([])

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
    <FormHandler setTodos={setTodos}/>
    <h1>ToDoList</h1>
    <TodoList todos={todos} toggleTodo={toggleTodo} deleteTodo={deleteTodo}/>
  </>);
}
export default App;