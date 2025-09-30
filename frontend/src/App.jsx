import { useState, useEffect } from "react";
import VehicleSelector from "./components/VehicleSelector";
import ChecklistList from "./components/ChecklistList";
import { fetchVehicles, fetchChecklist } from "./api/api";
import "./styles/App.css";

function App() {
  const [vehicles, setVehicles] = useState([]);
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [checklistItems, setChecklistItems] = useState([]);
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    async function loadVehicles() {
      const res = await fetchVehicles();
      if (res.success) setVehicles(res.vehicles);
      else console.error(res.error);
    }
    loadVehicles();
  }, []);

  useEffect(() => {
    if (!selectedVehicle) return;

    async function loadChecklist() {
      const res = await fetchChecklist(selectedVehicle.id);
      if (res.success) {
        const checklistWithChecked = (res.checklist || []).map(item => ({
          ...item,
          checked: item.checked ?? false
        }));
        setChecklistItems(checklistWithChecked);
        setCompleted(false);
      } else console.error(res.error);
    }
    loadChecklist();
  }, [selectedVehicle]);

  const handleToggleItem = (itemId) => {
    setChecklistItems(prev =>
      prev.map(item =>
        item.id === itemId ? { ...item, checked: !item.checked } : item
      )
    );
  };

  const handleCompleteChecklist = () => setCompleted(true);
  const handleResetChecklist = () => {
    setSelectedVehicle(null);
    setChecklistItems([]);
    setCompleted(false);
  };

  const allChecked = checklistItems.length > 0 && checklistItems.every(i => i.checked);

  return (
    <div className="h-screen w-screen flex flex-col items-center p-6 bg-gradient-to-br from-[#1A365D] via-[#2C5282] to-[#2A4365] text-[#E2E8F0] font-sans text-center">
      <h1 className="text-5xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-green-400 via-teal-400 to-blue-500 drop-shadow-xl mb-8 pb-2">
        Ambulance Checklist Manager
      </h1>

      {!selectedVehicle && !completed && (
        <VehicleSelector
          vehicles={vehicles}
          onSelect={setSelectedVehicle}
          className="w-full max-w-xl"
        />
      )}

      {selectedVehicle && !completed && (
        <div className="mt-8 w-full max-w-xl flex flex-col items-center space-y-4 text-center">
          <ChecklistList
            items={checklistItems}
            onToggleItem={handleToggleItem}
            className="w-full"
          />

          <button
            onClick={handleCompleteChecklist}
            disabled={!allChecked}
            className={`mt-6 w-full py-3 px-6 rounded-xl font-bold text-lg shadow-lg transition-all duration-300 transform 
            ${allChecked
                ? "bg-gradient-to-r from-[#38B2AC] to-[#2B6CB0] hover:scale-105 hover:from-[#2C7A7B] hover:to-[#2C5282] text-white cursor-pointer"
                : "bg-gray-600 text-gray-300 cursor-not-allowed opacity-70"
              }`}
          >
            Completa checklist
          </button>

          <button
            onClick={handleResetChecklist}
            className="mt-3 w-full py-3 px-6 rounded-xl font-bold text-lg shadow-lg transition-all duration-300 transform bg-gradient-to-r from-[#38B2AC] to-[#2B6CB0] hover:scale-105 hover:from-[#2C7A7B] hover:to-[#2C5282] text-white cursor-pointer"
          >
            Torna al menu mezzi
          </button>
        </div>
      )}

      {completed && (
        <div className="mt-16 flex flex-col items-center space-y-6 text-center">
          <h2 className="text-3xl font-bold text-[#38B2AC] animate-bounce">
            ✅ Checklist completata!
          </h2>
          <button
            onClick={handleResetChecklist}
            className="mt-4 py-3 px-6 rounded-xl bg-gradient-to-r from-[#2B6CB0] to-[#38B2AC] font-bold text-lg text-white shadow-lg hover:scale-105 transition-all"
          >
            Torna all'inizio
          </button>
        </div>
      )}
    </div>
  );
}

export default App;
