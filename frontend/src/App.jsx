import { useState, useEffect } from "react";
import VehicleSelector from "./components/VehicleSelector";
import ChecklistList from "./components/ChecklistList";
import { fetchVehicles, fetchChecklist } from "./api/api";
import "./styles/App.css";

function App() {
  const [vehicles, setVehicles] = useState([]);
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [checklistItems, setChecklistItems] = useState([]);

  // Fetch veicoli dal backend
  useEffect(() => {
    async function loadVehicles() {
      const res = await fetchVehicles();
      if (res.success) setVehicles(res.vehicles);
      else console.error(res.error);
    }
    loadVehicles();
  }, []);

  // Fetch checklist quando cambio veicolo
  useEffect(() => {
    if (!selectedVehicle) return;

    async function loadChecklist() {
      const res = await fetchChecklist(selectedVehicle.id);
      if (res.success) setChecklistItems(res.checklist);
      else console.error(res.error);
    }
    loadChecklist();
  }, [selectedVehicle]);

  const handleToggleItem = (itemId) => {
    setChecklistItems((prevItems) =>
      prevItems.map((item) =>
        item.id === itemId ? { ...item, checked: !item.checked } : item
      )
    );
  };

  const handleResetChecklist = () => {
    setSelectedVehicle(null);
    setChecklistItems([]);
  };

  // Controlla se tutti gli item sono spuntati
  const allChecked =
    checklistItems.length > 0 && checklistItems.every((item) => item.checked);

  return (
    <div className="h-screen w-screen flex flex-col items-center p-6 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-700 text-gray-100 font-sans">
      <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500 mb-8">
        Ambulance Checklist Manager
      </h1>

      {/* Selettore veicoli */}
      <VehicleSelector
        vehicles={vehicles}
        onSelect={setSelectedVehicle}
        className="w-full max-w-xl"
      />

      {selectedVehicle && (
        <div className="mt-8 w-full max-w-xl flex flex-col items-center">
          {/* Checklist */}
          <ChecklistList
            items={checklistItems}
            onToggleItem={handleToggleItem}
            className="w-full"
          />

          {/* Bottone di completamento */}
          <button
            onClick={handleResetChecklist}
            disabled={!allChecked}
            className={`mt-6 w-full py-3 px-6 rounded-xl font-bold text-lg shadow-lg transition-all duration-300 transform 
            ${allChecked
                ? "bg-gradient-to-r from-green-400 to-blue-500 hover:scale-105 hover:from-green-500 hover:to-blue-600 text-white cursor-pointer"
                : "bg-gray-600 text-gray-300 cursor-not-allowed opacity-70"
              }`}
          >
            Completa checklist
          </button>
        </div>
      )}
    </div>
  );
}

export default App;
