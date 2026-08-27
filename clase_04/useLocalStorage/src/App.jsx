
import useLocalStorage from "./hook/UseLocalStorage";

function App() {
  const [nombre, setNombre] = useLocalStorage("nombre", "");
  const [tema, setTema] = useLocalStorage("tema", "claro")

  return(
    <div style={{padding: "10px", background: tema === "claro" ?
      "#333" : "white", color: tema === "claro" ? "black" : "white"}}>
        
        <h1>hola ,{nombre || "invitado"}</h1>

        <input type="text" placeholder="Escriba su nombre" 
        value={nombre} onChange={(e)=> setNombre(e.target.value)}/>

        <button onClick={()=> setTema(tema === "claro" ? "oscuro" :
          "claro")}>Cambiar tema</button>
    </div>
  )
}
export default App;