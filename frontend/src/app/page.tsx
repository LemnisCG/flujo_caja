"use client"

import { createRenderInBrowserAbortSignal } from "next/dist/server/app-render/dynamic-rendering";
import { useState } from "react";

interface ICashFlow {
  tipo: "Ingreso" | "Gasto";
  monto: number;
  description: string;
}

export default function Home() {
  const [response, setResponse] = useState<ICashFlow>();
  const [formValue, setFormValue] = useState<ICashFlow>({
    tipo: "Ingreso",
    monto: 0,
    description: "a"
  });

  const handleCreate = async () => {
    const response = await fetch("http://localhost:4000/api/cash-flow", {
      method: "POST",
      headers: {
      'Content-Type': 'application/json'
      },
      body: JSON.stringify(formValue)
    })
    const data = await response.json();
    console.log(data)
    setResponse(data)
    console.log(response)
  }

  return (
    <form method="POST" >
      <label htmlFor="type">Tipo</label>
      <select name="type" id="type"
        value={formValue?.tipo}
        onChange={(e) => {
          console.log(e.target.value)
          setFormValue({...formValue, tipo: e.target.value })}
        }
      >
        <option value="Ingreso">Ingreso</option>
        <option value="Gasto">Gasto</option>
      </select>

      <label htmlFor="monto">Monto</label>
      <input id="monto" name="monto" type="number" 
      onChange={(e) => setFormValue({...formValue, monto: Number(e.target.value)})}/>

      <label htmlFor="description">Descripcion</label>
      <input id="description" name="description" type="text" onChange={(e) => setFormValue({...formValue, description: e.target.value})}/>
      <button onClick={(e) => {
        e.preventDefault();
        handleCreate();
      }}>Enviar</button>
    </form>
  );
}
