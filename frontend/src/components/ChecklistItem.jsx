function ChecklistItem({ item, onToggle }) {
    if (!item) return null;

    return (
        <div
            onClick={() => onToggle(item.id)}
            className="flex items-center gap-3 p-3 mb-4 w-full rounded-lg cursor-pointer transition-all hover:scale-105"
            style={{
                background: item.checked ? "#1A202C" : "#2A4365",
                border: "2px solid",
                borderImageSlice: 1,
                borderImageSource: "linear-gradient(to right, #38B2AC, #2B6CB0)"
            }}
        >
            <input
                type="checkbox"
                checked={item.checked || false}
                readOnly
                className="w-5 h-5 rounded-md accent-[#38B2AC] pointer-events-none"
            />
            <span className={item.checked ? "line-through opacity-70" : ""}>
                {item.name}
            </span>
        </div>
    );
}

export default ChecklistItem;
