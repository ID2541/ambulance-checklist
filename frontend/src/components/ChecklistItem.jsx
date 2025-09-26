function ChecklistItem({ item, onToggle }) {
    return (
        <div>
            <input
                type="checkbox"
                checked={item.checked}
                onChange={() => onToggle(item.id)}
            />
            {item.name}
        </div>
    );
}

export default ChecklistItem;
