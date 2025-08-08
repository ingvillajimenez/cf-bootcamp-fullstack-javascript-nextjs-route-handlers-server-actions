'use client';

import { useActionState } from 'react';

export default function AddForm({ sendForm }) {
  const [state, formAction] = useActionState(sendForm, {
    message: null,
  });

  console.log(state);

  return (
    <form action={formAction}>
      <label htmlFor="person">Nombre de la persona</label>
      <input
        type="text"
        name="person"
        id="person"
        placeholder="Juan Perez"
        // required
      />
      <label htmlFor="address">Direccion</label>
      <input
        type="text"
        name="address"
        id="address"
        placeholder="Av. Baja California Norte 200"
        // required
      />
      <button type="submit">Enviar</button>
      {state.message && <p>{state.message}</p>}
    </form>
  );
}
