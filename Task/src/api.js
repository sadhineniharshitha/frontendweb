import axios from "axios";

const API = axios.create({ baseURL: "http://127.0.0.1:5000" });

export const addPatient = (patient) => API.post("/add_patient", patient);
export const getPatients = () => API.get("/patients");
export const downloadInvoice = (id) => window.open(`http://127.0.0.1:5000/download_invoice/${id}`);