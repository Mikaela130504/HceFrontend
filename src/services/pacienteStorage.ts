import type { Paciente } from "../models/Paciente";

const STORAGE_KEY = "hce_pacientes";

/* Obtener pacientes */
export const obtenerPacientes = (): Paciente[] => {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
};

/* Guardar lista completa */
const guardarPacientes = (pacientes: Paciente[]) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(pacientes));
};

/* Registrar paciente nuevo */
export const registrarPaciente = (paciente: Paciente) => {
  const pacientes = obtenerPacientes();

  // Evitar duplicados por cédula
  const existe = pacientes.some(p => p.cedula === paciente.cedula);
  if (existe) {
    throw new Error("El paciente ya está registrado");
  }

  pacientes.push(paciente);
  guardarPacientes(pacientes);
};

/* Buscar paciente por cédula */
export const buscarPacientePorCedula = (cedula: string): Paciente | undefined => {
  return obtenerPacientes().find(p => p.cedula === cedula);
};
