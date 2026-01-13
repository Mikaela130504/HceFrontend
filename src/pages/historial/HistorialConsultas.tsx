import { useState } from "react";
import { v4 as uuidv4 } from "uuid";

export default function HistoriaClinica() {
  const [activeTab, setActiveTab] = useState<
    | "anamnesis"
    | "antecedentesPerinatales"
    | "inmunizaciones"
    | "antecedentesPersonales"
    | "antecedentesFamiliares"
    | "desarrollo"
    | "examenFisico"
    | "diagnosticoPlan"
  >("anamnesis");

  // ================= ANAMNESIS =================
  const [motivoConsulta, setMotivoConsulta] = useState("");
  const [enfermedadActual, setEnfermedadActual] = useState("");

  // ================= ANTECEDENTES PERINATALES =================
  const [productoGestacion, setProductoGestacion] = useState("");
  const [edadGestacional, setEdadGestacional] = useState<number | "">("");
  const [viaParto, setViaParto] = useState("");
  const [pesoNacimiento, setPesoNacimiento] = useState<number | "">("");
  const [tallaNacimiento, setTallaNacimiento] = useState<number | "">("");
  const [apgarMin, setApgarMin] = useState<number | "">("");
  const [apgar5, setApgar5] = useState<number | "">("");
  const [complicacionesPerinatales, setComplicacionesPerinatales] = useState<Record<string, boolean>>({
    SDR: false,
    Ictericia: false,
    Sepsis: false,
  });

  // ================= INMUNIZACIONES =================
  const [estadoVacunacion, setEstadoVacunacion] = useState("");

  // ================= ANTECEDENTES PERSONALES =================
  const enfermedadesCronicasOptions = ["Asma", "Diabetes", "Cardiopatías", "Epilepsia"];
  const [enfermedadesCronicas, setEnfermedadesCronicas] = useState<Record<string, boolean>>(
    enfermedadesCronicasOptions.reduce((acc, cur) => ({ ...acc, [cur]: false }), {})
  );
  const [hospitalizaciones, setHospitalizaciones] = useState<{ si: boolean; causa: string; fecha: string }>({ si: false, causa: "", fecha: "" });
  const [cirugias, setCirugias] = useState<{ si: boolean; tipo: string; fecha: string }>({ si: false, tipo: "", fecha: "" });
  const [alergias, setAlergias] = useState<{ si: boolean; tipo: string; reaccion: string }>({ si: false, tipo: "", reaccion: "" });

  // ================= ANTECEDENTES FAMILIARES =================
  const enfermedadesFamiliaresOptions = ["HTA", "Diabetes", "Cáncer", "Enfermedades Genéticas"];
  const [enfermedadesFamiliares, setEnfermedadesFamiliares] = useState<Record<string, boolean>>(
    enfermedadesFamiliaresOptions.reduce((acc, cur) => ({ ...acc, [cur]: false }), {})
  );

  // ================= DESARROLLO PSICOMOTOR =================
  const [sostenCefalico, setSostenCefalico] = useState<number | "">("");
  const [sedestacion, setSedestacion] = useState<number | "">("");
  const [deambulacion, setDeambulacion] = useState<number | "">("");
  const [lenguaje, setLenguaje] = useState<number | "">("");
  const [alimentacion, setAlimentacion] = useState("");

  // ================= EXAMEN FISICO =================
  const [peso, setPeso] = useState<number | "">("");
  const [talla, setTalla] = useState<number | "">("");
  const [perimetroCefalico, setPerimetroCefalico] = useState<number | "">("");
  const [temperatura, setTemperatura] = useState<number | "">("");
  const [fc, setFc] = useState<number | "">("");
  const [fr, setFr] = useState<number | "">("");
  const [pa, setPa] = useState<{ sistolica: number | ""; diastolica: number | "" }>({ sistolica: "", diastolica: "" });
  const [spo2, setSpo2] = useState<number | "">("");

  const [aspectoGeneral, setAspectoGeneral] = useState<Record<string, boolean>>({
    Consciente: false,
    Alerta: false,
    Activo: false,
    Decaido: false,
  });

  const [pielFaneras, setPielFaneras] = useState<Record<string, boolean>>({
    Ictericia: false,
    Cianosis: false,
    Rash: false,
  });

  const [cabezaCuello, setCabezaCuello] = useState<Record<string, boolean>>({
    FontanelaAnterior: false,
    Adenopatias: false,
  });

  const [cardiopulmonar, setCardiopulmonar] = useState<Record<string, boolean>>({
    RuidosCardiacos: false,
    MurmulloVesicular: false,
    Soplos: false,
    Crepitantes: false,
  });

  const [abdomen, setAbdomen] = useState<Record<string, boolean>>({
    Blando: false,
    Depresible: false,
    DolorPalpacion: false,
    Hepatomegalia: false,
    Esplenomegalia: false,
  });

  const [neurologico, setNeurologico] = useState<Record<string, boolean>>({
    Reflejos: false,
    EstadoMental: false,
    TonoMuscular: false,
  });

  const [evolucionClinica, setEvolucionClinica] = useState("");

  // ================= DIAGNOSTICO Y PLAN =================
  const [diagnosticoPrincipal, setDiagnosticoPrincipal] = useState("");
  const [diagnosticosSecundarios, setDiagnosticosSecundarios] = useState("");
  const [impresionDiagnostica, setImpresionDiagnostica] = useState("");
  const [estudiosSolicitados, setEstudiosSolicitados] = useState("");
  const [resultadosRelevantes, setResultadosRelevantes] = useState("");
  const [manejoFarmacologico, setManejoFarmacologico] = useState("");
  const [manejoNoFarmacologico, setManejoNoFarmacologico] = useState<Record<string, boolean>>({
    Hidratacion: false,
    Dieta: false,
    Oxigeno: false,
    Fisioterapia: false,
  });
  const [pronostico, setPronostico] = useState("");

  // ================= GUARDAR =================
  const handleGuardarHistoria = () => {
    const historia = {
      id: uuidv4(),
      motivoConsulta,
      enfermedadActual,
      productoGestacion,
      edadGestacional,
      viaParto,
      pesoNacimiento,
      tallaNacimiento,
      apgarMin,
      apgar5,
      complicacionesPerinatales,
      estadoVacunacion,
      enfermedadesCronicas,
      hospitalizaciones,
      cirugias,
      alergias,
      enfermedadesFamiliares,
      sostenCefalico,
      sedestacion,
      deambulacion,
      lenguaje,
      alimentacion,
      peso,
      talla,
      perimetroCefalico,
      temperatura,
      fc,
      fr,
      pa,
      spo2,
      aspectoGeneral,
      pielFaneras,
      cabezaCuello,
      cardiopulmonar,
      abdomen,
      neurologico,
      evolucionClinica,
      diagnosticoPrincipal,
      diagnosticosSecundarios,
      impresionDiagnostica,
      estudiosSolicitados,
      resultadosRelevantes,
      manejoFarmacologico,
      manejoNoFarmacologico,
      pronostico,
    };
    console.log("Historia clínica registrada:", historia);
    alert("Historia clínica registrada correctamente");
  };

  return (
    <>
      <h4 className="mb-4">Historia Clínica</h4>

      {/* ====== Tabs ====== */}
      <ul className="nav nav-tabs mb-3">
        {[
          { key: "anamnesis", label: "Anamnesis" },
          { key: "antecedentesPerinatales", label: "Antecedentes Perinatales" },
          { key: "inmunizaciones", label: "Inmunizaciones" },
          { key: "antecedentesPersonales", label: "Antecedentes Personales" },
          { key: "antecedentesFamiliares", label: "Antecedentes Familiares" },
          { key: "desarrollo", label: "Desarrollo Psicomotor" },
          { key: "examenFisico", label: "Examen Físico" },
          { key: "diagnosticoPlan", label: "Diagnóstico y Plan" },
        ].map((tab) => (
          <li key={tab.key} className="nav-item">
            <button
              className={`nav-link ${activeTab === tab.key ? "active" : ""}`}
              onClick={() => setActiveTab(tab.key as any)}
            >
              {tab.label}
            </button>
          </li>
        ))}
      </ul>

      <div className="card p-3 mb-3" style={{ maxHeight: "70vh", overflowY: "auto" }}>
        {/* ================= ANAMNESIS ================= */}
        {activeTab === "anamnesis" && (
          <>
            <div className="mb-3">
              <label>Motivo de Consulta (MC)</label>
              <textarea className="form-control" value={motivoConsulta} onChange={(e) => setMotivoConsulta(e.target.value)} />
            </div>
            <div className="mb-3">
              <label>Enfermedad Actual (EA)</label>
              <textarea className="form-control" value={enfermedadActual} onChange={(e) => setEnfermedadActual(e.target.value)} />
            </div>
          </>
        )}

        {/* ================= ANTECEDENTES PERINATALES ================= */}
        {activeTab === "antecedentesPerinatales" && (
          <>
            <div className="mb-3">
              <label>Producto de Gestación</label>
              <select className="form-select" value={productoGestacion} onChange={(e) => setProductoGestacion(e.target.value)}>
                <option value="">Seleccione</option>
                <option>Única</option>
                <option>Gemelar</option>
                <option>Múltiple</option>
                <option>Desconoce/No recuerda</option>
              </select>
            </div>
            <div className="mb-3">
              <label>Edad Gestacional al Nacer (semanas)</label>
              <input type="number" className="form-control" value={edadGestacional} onChange={(e) => setEdadGestacional(Number(e.target.value))} />
            </div>
            <div className="mb-3">
              <label>Vía del Parto</label>
              <select className="form-select" value={viaParto} onChange={(e) => setViaParto(e.target.value)}>
                <option value="">Seleccione</option>
                <option>Vaginal</option>
                <option>Cesárea</option>
                <option>Desconoce/No recuerda</option>
              </select>
            </div>
            <div className="mb-3">
              <label>Peso al Nacer (g)</label>
              <input type="number" className="form-control" value={pesoNacimiento} onChange={(e) => setPesoNacimiento(Number(e.target.value))} />
            </div>
            <div className="mb-3">
              <label>Talla al Nacer (cm)</label>
              <input type="number" className="form-control" value={tallaNacimiento} onChange={(e) => setTallaNacimiento(Number(e.target.value))} />
            </div>
            <div className="mb-3">
              <label>Apgar al minuto</label>
              <input type="number" className="form-control" value={apgarMin} onChange={(e) => setApgarMin(Number(e.target.value))} />
            </div>
            <div className="mb-3">
              <label>Apgar a los 5 minutos</label>
              <input type="number" className="form-control" value={apgar5} onChange={(e) => setApgar5(Number(e.target.value))} />
            </div>
            <div className="mb-3">
              <label>Complicaciones Perinatales</label>
              {Object.keys(complicacionesPerinatales).map((key) => (
                <div className="form-check" key={key}>
                  <input
                    className="form-check-input"
                    type="checkbox"
                    checked={complicacionesPerinatales[key]}
                    onChange={() =>
                      setComplicacionesPerinatales({ ...complicacionesPerinatales, [key]: !complicacionesPerinatales[key] })
                    }
                  />
                  <label className="form-check-label">{key}</label>
                </div>
              ))}
            </div>
          </>
        )}

        {activeTab === "inmunizaciones" && (
  <>
    <div className="mb-3">
      <label>Estado de Vacunación</label>
      <select className="form-select" value={estadoVacunacion} onChange={e => setEstadoVacunacion(e.target.value)}>
        <option value="">Seleccione</option>
        <option>Completo para la edad</option>
        <option>Incompleto</option>
        <option>No vacunado</option>
      </select>
    </div>
  </>
)}
{activeTab === "antecedentesPersonales" && (
  <>
    <h6>Enfermedades Crónicas Diagnosticas</h6>
    {Object.keys(enfermedadesCronicas).map(key => (
      <div className="form-check" key={key}>
        <input
          className="form-check-input"
          type="checkbox"
          checked={enfermedadesCronicas[key]}
          onChange={() => setEnfermedadesCronicas({ ...enfermedadesCronicas, [key]: !enfermedadesCronicas[key] })}
        />
        <label className="form-check-label">{key}</label>
      </div>
    ))}

    <h6 className="mt-3">Hospitalizaciones Previas</h6>
    <div className="form-check">
      <input type="checkbox" className="form-check-input" checked={hospitalizaciones.si} onChange={() => setHospitalizaciones({ ...hospitalizaciones, si: !hospitalizaciones.si })}/>
      <label className="form-check-label">Sí</label>
    </div>
    {hospitalizaciones.si && (
      <>
        <input className="form-control mt-2 mb-1" placeholder="Causa" value={hospitalizaciones.causa} onChange={e => setHospitalizaciones({...hospitalizaciones, causa: e.target.value})}/>
        <input type="date" className="form-control mb-2" value={hospitalizaciones.fecha} onChange={e => setHospitalizaciones({...hospitalizaciones, fecha: e.target.value})}/>
      </>
    )}

    <h6>Cirugías Previas</h6>
    <div className="form-check">
      <input type="checkbox" className="form-check-input" checked={cirugias.si} onChange={() => setCirugias({ ...cirugias, si: !cirugias.si })}/>
      <label className="form-check-label">Sí</label>
    </div>
    {cirugias.si && (
      <>
        <input className="form-control mt-2 mb-1" placeholder="Tipo" value={cirugias.tipo} onChange={e => setCirugias({...cirugias, tipo: e.target.value})}/>
        <input type="date" className="form-control mb-2" value={cirugias.fecha} onChange={e => setCirugias({...cirugias, fecha: e.target.value})}/>
      </>
    )}

    <h6>Alergias</h6>
    <div className="form-check">
      <input type="checkbox" className="form-check-input" checked={alergias.si} onChange={() => setAlergias({...alergias, si: !alergias.si})}/>
      <label className="form-check-label">Sí</label>
    </div>
    {alergias.si && (
      <>
        <input className="form-control mt-2 mb-1" placeholder="Tipo (Medicamento/Alimento)" value={alergias.tipo} onChange={e => setAlergias({...alergias, tipo: e.target.value})}/>
        <input className="form-control mb-2" placeholder="Reacción" value={alergias.reaccion} onChange={e => setAlergias({...alergias, reaccion: e.target.value})}/>
      </>
    )}
  </>
)}
{activeTab === "antecedentesFamiliares" && (
  <>
    <h6>Enfermedades Hereditarias/Crónicas Familiares</h6>
    {Object.keys(enfermedadesFamiliares).map(key => (
      <div className="form-check" key={key}>
        <input type="checkbox" className="form-check-input" checked={enfermedadesFamiliares[key]} onChange={() => setEnfermedadesFamiliares({...enfermedadesFamiliares, [key]: !enfermedadesFamiliares[key]})}/>
        <label className="form-check-label">{key}</label>
      </div>
    ))}
  </>
)}
{activeTab === "desarrollo" && (
  <>
    <div className="mb-3">
      <label>Sostén Cefálico (meses)</label>
      <input type="number" className="form-control" value={sostenCefalico} onChange={e => setSostenCefalico(Number(e.target.value))}/>
    </div>
    <div className="mb-3">
      <label>Sedestación (meses)</label>
      <input type="number" className="form-control" value={sedestacion} onChange={e => setSedestacion(Number(e.target.value))}/>
    </div>
    <div className="mb-3">
      <label>Deambulación (meses)</label>
      <input type="number" className="form-control" value={deambulacion} onChange={e => setDeambulacion(Number(e.target.value))}/>
    </div>
    <div className="mb-3">
      <label>Lenguaje (primeras palabras, meses)</label>
      <input type="number" className="form-control" value={lenguaje} onChange={e => setLenguaje(Number(e.target.value))}/>
    </div>
    <div className="mb-3">
      <label>Alimentación</label>
      <select className="form-select" value={alimentacion} onChange={e => setAlimentacion(e.target.value)}>
        <option value="">Seleccione</option>
        <option>Lactancia Materna Exclusiva</option>
        <option>Fórmula</option>
        <option>Ablactación</option>
        <option>Desconoce/No recuerda</option>
      </select>
    </div>
  </>
)}
{activeTab === "examenFisico" && (
  <>
    <div className="mb-3">
      <label>Peso (kg)</label>
      <input type="number" className="form-control" value={peso} onChange={e => setPeso(Number(e.target.value))}/>
    </div>
    <div className="mb-3">
      <label>Talla/Longitud (cm)</label>
      <input type="number" className="form-control" value={talla} onChange={e => setTalla(Number(e.target.value))}/>
    </div>
    <div className="mb-3">
      <label>Perímetro Cefálico (cm)</label>
      <input type="number" className="form-control" value={perimetroCefalico} onChange={e => setPerimetroCefalico(Number(e.target.value))}/>
    </div>
    <div className="mb-3">
      <label>Temperatura (°C)</label>
      <input type="number" className="form-control" value={temperatura} onChange={e => setTemperatura(Number(e.target.value))}/>
    </div>
    <div className="mb-3">
      <label>Frecuencia Cardíaca (lpm)</label>
      <input type="number" className="form-control" value={fc} onChange={e => setFc(Number(e.target.value))}/>
    </div>
    <div className="mb-3">
      <label>Frecuencia Respiratoria (rpm)</label>
      <input type="number" className="form-control" value={fr} onChange={e => setFr(Number(e.target.value))}/>
    </div>
    <div className="mb-3">
      <label>Presión Arterial (mmHg)</label>
      <div className="d-flex gap-2">
        <input type="number" className="form-control" placeholder="Sistólica" value={pa.sistolica} onChange={e => setPa({...pa, sistolica: Number(e.target.value)})}/>
        <input type="number" className="form-control" placeholder="Diastólica" value={pa.diastolica} onChange={e => setPa({...pa, diastolica: Number(e.target.value)})}/>
      </div>
    </div>
    <div className="mb-3">
      <label>Saturación de Oxígeno (%)</label>
      <input type="number" className="form-control" value={spo2} onChange={e => setSpo2(Number(e.target.value))}/>
    </div>
    <div className="mb-3">
      <label>Aspecto General</label>
      {Object.keys(aspectoGeneral).map(key => (
        <div className="form-check" key={key}>
          <input type="checkbox" className="form-check-input" checked={aspectoGeneral[key]} onChange={() => setAspectoGeneral({...aspectoGeneral, [key]: !aspectoGeneral[key]})}/>
          <label className="form-check-label">{key}</label>
        </div>
      ))}
    </div>
    {/* Puedes agregar aquí pielFaneras, cabezaCuello, cardiopulmonar, abdomen, neurologico de la misma forma */}
    <div className="mb-3">
      <label>Evolución Clínica</label>
      <textarea className="form-control" value={evolucionClinica} onChange={e => setEvolucionClinica(e.target.value)} />
    </div>
  </>
)}
{activeTab === "diagnosticoPlan" && (
  <>
    <div className="mb-3">
      <label>Diagnóstico Principal (CIE-10/11)</label>
      <input type="text" className="form-control" value={diagnosticoPrincipal} onChange={e => setDiagnosticoPrincipal(e.target.value)}/>
    </div>
    <div className="mb-3">
      <label>Diagnósticos Secundarios (CIE-10/11)</label>
      <input type="text" className="form-control" value={diagnosticosSecundarios} onChange={e => setDiagnosticosSecundarios(e.target.value)}/>
    </div>
    <div className="mb-3">
      <label>Impresión Diagnóstica</label>
      <textarea className="form-control" value={impresionDiagnostica} onChange={e => setImpresionDiagnostica(e.target.value)} />
    </div>
    <div className="mb-3">
      <label>Estudios y Laboratorios Solicitados</label>
      <textarea className="form-control" value={estudiosSolicitados} onChange={e => setEstudiosSolicitados(e.target.value)} />
    </div>
    <div className="mb-3">
      <label>Resultados Relevantes</label>
      <textarea className="form-control" value={resultadosRelevantes} onChange={e => setResultadosRelevantes(e.target.value)} />
    </div>
    <div className="mb-3">
      <label>Manejo Farmacológico</label>
      <textarea className="form-control" value={manejoFarmacologico} onChange={e => setManejoFarmacologico(e.target.value)} />
    </div>
    <div className="mb-3">
      <label>Manejo No Farmacológico</label>
      {Object.keys(manejoNoFarmacologico).map(key => (
        <div className="form-check" key={key}>
          <input type="checkbox" className="form-check-input" checked={manejoNoFarmacologico[key]} onChange={() => setManejoNoFarmacologico({...manejoNoFarmacologico, [key]: !manejoNoFarmacologico[key]})}/>
          <label className="form-check-label">{key}</label>
        </div>
      ))}
    </div>
    <div className="mb-3">
      <label>Pronóstico</label>
      <select className="form-select" value={pronostico} onChange={e => setPronostico(e.target.value)}>
        <option value="">Seleccione</option>
        <option>Bueno</option>
        <option>Reservado</option>
        <option>Malo</option>
      </select>
    </div>
  </>
)}

      </div>

      <div className="text-end">
        <button className="btn btn-success mt-3" onClick={handleGuardarHistoria}>
          Guardar Historia Clínica
        </button>
      </div>
    </>
  );
}
