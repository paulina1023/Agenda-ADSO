import { useState, useEffect } from "react";

//url de la base de datos 
const API= ""

export default function app(){
  const[tareas,setTareas]=useState([]);
  const [texto,setTexto]=useState("");

  useEffect(()=>{
    fetch (API)
      .then((res) => res.json())
      .then((data) => setTareas(data));
  },[]);

  function agregarTarea(){
    if(texto.trim())return;

    fetch(API,{
      method:"POST",
      headers: {"content-Type": "application/json"},
      body: JSON.stringify({texto,estado:"pendiente"}),
    })
     .then((res)=> res.json())
     .then((nuevo)=>{
      setTareas((prev)=>[...prev,nuevo]);
      setTexto("");
     })
  }
  function eliminarTarea(id){
    fetch(`${API}`)
  }
}return(pass)