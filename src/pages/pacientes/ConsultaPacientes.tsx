import { useEffect, useState } from "react";
import { obtenerPacientes } from "../../services/pacienteStorage"; // tu servicio para leer pacientes
import { jsPDF } from "jspdf";

export default function ConsultarPaciente() {
  const [pacientes, setPacientes] = useState<any[]>([]);
  const [historiaSeleccionada, setHistoriaSeleccionada] = useState<any | null>(null);

  useEffect(() => {
    const lista = obtenerPacientes();
    setPacientes(lista);
  }, []);

  const handleLlenarHistoria = (paciente: any) => {
    setHistoriaSeleccionada(paciente); // aquí puedes abrir un modal o redirigir al formulario de HCE
  };

  const handleVerHistoria = (paciente: any) => {
    setHistoriaSeleccionada(paciente); // abrir modal o página para mostrar historia
  };

  const handleDescargarPDF = (paciente: any) => {
    const doc = new jsPDF();
    doc.setFontSize(12);
    doc.text(`Historia Clínica de ${paciente.nombres} ${paciente.apellidos}`, 10, 10);

    if (paciente.historiaClinica) {
      let y = 20;
      Object.entries(paciente.historiaClinica).forEach(([key, value]: any) => {
        if (typeof value === "object") {
          doc.text(`${key}:`, 10, y);
          y += 6;
          Object.entries(value).forEach(([k,v]: any) => {
            doc.text(`  ${k}: ${v}`, 12, y);
            y += 6;
          });
        } else {
          doc.text(`${key}: ${value}`, 10, y);
          y += 6;
        }
      });
    } else {
      doc.text("No hay historia clínica registrada.", 10, 20);
    }

    doc.save(`Historia_${paciente.nombres}_${paciente.apellidos}.pdf`);
  };

  return (
    <>
      <h4 className="mb-4">Consultar Pacientes</h4>
      <table className="table table-bordered table-striped">
        <thead>
          <tr>
            <th>Cédula</th>
            <th>Nombres</th>
            <th>Apellidos</th>
            <th>Fecha de Nacimiento</th>
            <th>Sexo</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {pacientes.map(p => (
            <tr key={p.id}>
              <td>{p.cedula}</td>
              <td>{p.nombres}</td>
              <td>{p.apellidos}</td>
              <td>{p.fechaNacimiento}</td>
              <td>{p.sexo}</td>
              <td>
                {!p.historiaClinica ? (
                  <button className="btn btn-primary btn-sm me-2" onClick={() => handleLlenarHistoria(p)}>Llenar HCE</button>
                ) : (
                  <>
                    <button className="btn btn-success btn-sm me-2" onClick={() => handleVerHistoria(p)}>Ver HCE</button>
                    <button className="btn btn-secondary btn-sm" onClick={() => handleDescargarPDF(p)}>PDF</button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {historiaSeleccionada && (
        <div className="card p-3 mt-4">
          <h5>Historia Clínica: {historiaSeleccionada.nombres} {historiaSeleccionada.apellidos}</h5>
          <pre>{JSON.stringify(historiaSeleccionada.historiaClinica, null, 2)}</pre>
        </div>
      )}
    </>
  );
}
