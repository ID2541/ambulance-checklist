import ChecklistItem from "./ChecklistItem";

function ChecklistList({ items, onToggleItem }) {
    if (!items || items.length === 0) {
        return <p className="text-[#E2E8F0] mt-4 text-center">Nessun item disponibile</p>;
    }

    return (
        <div className="flex flex-col w-full items-start"> {/* items-start mantiene gli item a sinistra */}
            {items.map((item) => (
                <ChecklistItem key={item.id} item={item} onToggle={onToggleItem} />
            ))}
        </div>
    );
}

export default ChecklistList;
