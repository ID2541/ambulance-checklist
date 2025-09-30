import { useState } from "react";

function VehicleSelector({ vehicles, onSelect, className = "" }) {
    const [selectedVehicleId, setSelectedVehicleId] = useState("");

    const handleChange = (e) => {
        const vehicleId = parseInt(e.target.value);
        setSelectedVehicleId(vehicleId);
        const vehicle = vehicles.find((v) => v.id === vehicleId);
        onSelect(vehicle || null);
    };

    return (
        <div className={`flex flex-col items-center space-y-4 ${className} text-center`}>
            <label className="text-lg font-semibold text-[#E2E8F0]">
                🚑 Seleziona il mezzo
            </label>
            <div className="w-full rounded-xl p-[2px] bg-gradient-to-r from-[#38B2AC] to-[#2B6CB0]">
                <select
                    value={selectedVehicleId}
                    onChange={handleChange}
                    className="w-full py-3 px-4 rounded-lg bg-[#2A4365] text-[#E2E8F0] shadow-md border-none focus:outline-none focus:ring-2 focus:ring-[#38B2AC] transition-all text-center"
                >
                    <option value="">-- Scegli un'ambulanza --</option>
                    {vehicles.map((v) => (
                        <option key={v.id} value={v.id}>
                            {v.name}
                        </option>
                    ))}
                </select>
            </div>
        </div>
    );
}

export default VehicleSelector;
