export default function BarraDueno({ alSalir }) {
  return (
    <div className="barra-dueno">
      🔑 Modo dueño: estás viendo tus Tareas. Los visitantes no las ven.
      <button onClick={alSalir}>Salir del modo dueño</button>
    </div>
  );
}
