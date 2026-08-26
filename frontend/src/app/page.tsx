"use client"

import { useCallback, useEffect, useState } from "react";

enum ECashFlowType {
  INGRESO = "Ingreso",
  GASTO = "Gasto"
}

interface ICashFlow {
  tipo: ECashFlowType;
  monto: number;
  description: string;
}
interface ICashFlowResponse {
  id: string
  fecha: string;
  tipo: ECashFlowType;
  monto: number;
  description: string;

}

interface Cursor {
  cursorId?: number;
  cursorDate?: string;
}

interface Meta {
  hasNextPage: boolean;
  nextCursor?: Cursor | null;
}

export default function Home() {
  const [formValue, setFormValue] = useState<ICashFlow>({
    tipo: ECashFlowType.INGRESO,
    monto: 0,
    description: ""
  });

  const [cashFlow, setCashFlow] = useState<ICashFlowResponse[]>([])
  const [totalBalance, setTotalBalance] = useState<number>(0);
  const [cursor, setCursor] = useState<Cursor | null>(null);
  const [nextCursor, setNextCursor] = useState<Cursor | null>(null);

  useEffect(() => {
    const fetchCashFlow = async () => {
      const url = new URL("http://localhost:4000/api/cash-flow");

      if (cursor?.cursorId != null && cursor?.cursorDate) {
        url.searchParams.append("cursorId", String(cursor.cursorId));
        url.searchParams.append("cursorDate", cursor.cursorDate);
        url.searchParams.append("limit", String(10));
      }
      const response = await fetch(url);
      const data = await response.json();
      const meta: Meta = data?.data?.meta ?? { hasNextPage: false, nextCursor: null };

      setCashFlow(data?.data?.data ?? []);
      setTotalBalance(data?.data?.saldoTotal ?? 0);
      setNextCursor(meta.nextCursor ?? null);

    };

    fetchCashFlow()
  }, [cursor]); 

  
  const handleCreate = async () => {
    const response = await fetch("http://localhost:4000/api/cash-flow", {
      method: "POST",
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(formValue)
    })

    const body = await response.json();

    if (response.ok) {
      setCashFlow((prev) => [body.cashFlow, ...prev])
    }

  }

  return (
    <main className="flex flex-col space-y-4 p-5">
      <section className="">
        <div className="p-6 rounded-xl shadow-lg shadow-gray-300 bg-white">
          <h2 className="">SALDO TOTAL</h2>
          <p className="text-4xl font-bold"><span className="text-green-800">$</span>{totalBalance}</p>
        </div>
      </section>
      <section className="">
        <div className="p-6 rounded-xl shadow-lg shadow-gray-300 bg-white space-y-4">
          <h2 className="text-xl font-bold ">Actividad Reciente</h2>
          <div className="flex flex-col p-2 space-y-2">
            {cashFlow.map((cf, idx) => {

              return <div key={cf.id} className="flex justify-between items-center">
                <div>
                  <p className="font-semibold">{cf?.description}</p>
                  <p className="text-gray-500">{cf.fecha}</p>
                </div>
                {cf.tipo === "Ingreso"
                  ? <span className="text-green-500 font-semibold">+${cf.monto}</span>
                  : <span className="text-red-500 font-semibold">-${cf.monto}</span>
                }
              </div>
            })}
            {nextCursor && (
              <button
                type="button"
                onClick={() => setCursor(nextCursor)}
                className="mt-4 self-end rounded-xl bg-blue-600 px-4 py-2 text-white hover:bg-blue-500"
              >
                Siguiente
              </button>
            )}
          </div>
        </div>
      </section>
      <form method="POST" className="flex flex-col p-6 rounded-xl shadow-lg shadow-gray-300 bg-white space-y-4" >
        <div className="flex flex-col">
          <label htmlFor="type" className="text-gray-500">Tipo</label>
          <select name="type" id="type"
            value={formValue?.tipo}
            className="p-4 rounded-xl shadow-lg shadow-gray-300"
            onChange={(e) => {
              console.log(e.target.value)
              setFormValue({ ...formValue, tipo: e.target.value as ECashFlowType })
            }
            }
          >
            <option value="Ingreso">Ingreso</option>
            <option value="Gasto">Gasto</option>
          </select>
        </div>
        <div className="flex flex-col">
          <label htmlFor="monto" className="text-gray-500">Monto</label>
          <input value={formValue?.monto} className="p-4 rounded-xl shadow-lg shadow-gray-300" id="monto" name="monto" type="number"
            onChange={(e) => setFormValue({ ...formValue, monto: Number(e.target.value) })} />
        </div>
        <div className="flex flex-col">
          <label htmlFor="description" className="text-gray-500">Descripcion</label>
          <input value={formValue?.description} className="p-4 rounded-xl shadow-lg shadow-gray-300" id="description" name="description" type="text" onChange={(e) => setFormValue({ ...formValue, description: e.target.value })} />
        </div>
        <button
          onClick={(e) => {
            e.preventDefault();
            handleCreate();
          }}
          className="p-2 bg-blue-600 rounded-xl hover:bg-blue-500 cursor-pointer hover:scale-101 text-white"
        >
          Enviar
        </button>

      </form>
    </main>
  );
}
