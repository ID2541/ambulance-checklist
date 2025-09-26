import { useState } from "react";

function VehicleSelector({ vehicles, onSelect }) {
    const [selectedVehicleId, setSelectedVehicleId] = useState("");

    const handleChange = (e) => {
        const vehicleId = parseInt(e.target.value);
        setSelectedVehicleId(vehicleId);
        const vehicle = vehicles.find(v => v.id === vehicleId);
        onSelect(vehicle || null); // passa l'intero oggetto o null
    };

    return (
        <div>
            <label>Seleziona mezzo:</label>
            <select value={selectedVehicleId} onChange={handleChange}>
                <option value="">-- Seleziona --</option>
                {vehicles.map((v) => (
                    <option key={v.id} value={v.id}>
                        {v.name}
                    </option>
                ))}
            </select>
        </div>
    );
}

export default VehicleSelector;
