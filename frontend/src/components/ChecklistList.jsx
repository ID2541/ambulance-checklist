import ChecklistItem from "./ChecklistItem";

function ChecklistList({ items, onToggleItem }) {
    return (
        <div>
            {items.map((item) => (
                <ChecklistItem key={item.id} item={item} onToggle={onToggleItem} />
            ))}
        </div>
    );
}

export default ChecklistList;
