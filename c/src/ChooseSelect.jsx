import { useState } from "react";

 export const ChooseSelect = () => {
   const [color, setColor] = useState('rojo');

  return (
    <div>
      <select value={color} onChange={(e) => setColor(e.target.value)}>
        <option value="rojo">Rojo</option>
        <option value="verde">Verde</option>
        <option value="azul">Azul</option>
      </select>

      <p>Color seleccionado: {color}</p>
    </div>
  );
}

