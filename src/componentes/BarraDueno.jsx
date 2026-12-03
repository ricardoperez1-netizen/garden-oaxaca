export default function BarraDueno({ usuario, alSalir }) {
  return (
    <div className="barra-dueno">
      🔑 Sesión de dueño ({usuario.email}). Puedes agregar, editar y borrar plantas.
      <button onClick={alSalir}>Cerrar sesión</button>
    </div>
  );
}
