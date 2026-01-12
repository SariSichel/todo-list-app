import './App.css'
import TodoList from './TodoList'
import { useState } from 'react'

function App() {
const[showList, setShowList]=useState(false);
const [username, setUsername] = useState("");
const[showForm, setShowForm]=useState(true);


const logIn= async(e)=>{
     e.preventDefault(); 
const url = `https://jsonplaceholder.typicode.com/users?name=${username}`;
    const response= await fetch (url);
    const data= await response.json();
    if(data.length>0){
        setShowList(true);
        setShowForm(false);
    }
    else{
        alert("invalid user");}
}
    return(
        <>
       { showForm &&<form onSubmit={logIn}>
            <label>name:</label>
<input id="username" type="text" value={username} onChange={e => setUsername(e.target.value)} />
            <br></br>
            <button type="submit">log in</button>
        </form>}
        
        {showList&&<TodoList></TodoList>}
        </>
    )
}

export default App
