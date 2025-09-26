const API_BASE = "http://localhost:3001"; // backend Docker

export async function fetchVehicles() {
    try {
        const res = await fetch(`${API_BASE}/vehicles`);
        const data = await res.json();
        return data;
    } catch (err) {
        console.error("Errore fetchVehicles:", err);
        return { success: false, error: err.message };
    }
}

export async function fetchChecklist(vehicleId) {
    try {
        const res = await fetch(`${API_BASE}/checklist/${vehicleId}`);
        const data = await res.json();
        return data;
    } catch (err) {
        console.error("Errore fetchChecklist:", err);
        return { success: false, error: err.message };
    }
}
