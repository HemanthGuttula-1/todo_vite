import {useState} from 'react'

function FormHandler({setTodos}){
  const [newItem, setNewItem] = useState("")
  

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

    return(
    <form onSubmit={handleSubmit} className="formList">
        <div className="input">
        <label htmlFor="item">New Item</label>
        <input type="text" id="item"  
            value={newItem} onChange={e=>setNewItem(e.target.value)} />
        </div>
        <button className="btn">Add</button>
    </form>
    );
}
export default FormHandler;