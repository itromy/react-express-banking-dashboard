import { useState } from "react";

export type SortByProps = {
    value: string;
    sortDirection?: SortDirection,
    onChange?: (direction: SortDirection) => void
}

export type SortDirection = "asc" | "desc";
export const SortBy = ({value, sortDirection = "asc", onChange}: SortByProps) => {
    const [sortDirectionState, setSortDirectionState] = useState(sortDirection);

    const onToggle = () => {
        const newDirection = sortDirectionState === 'asc' ? 'desc' : 'asc';
        setSortDirectionState(newDirection);
        onChange?.(newDirection);
    }

    return (
        <button
            className="mr-2 inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-sm font-medium text-slate-700 shadow-sm ring-1 ring-slate-200 transition-colors hover:bg-slate-50 hover:text-slate-900"
            onClick={onToggle}>
            {value}
            {sortDirectionState === 'desc' ? "▲": "▼"}
        </button>
    )
}