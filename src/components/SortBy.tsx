import { useState } from "react";

export type SortByProps<T> = Sort<T> & {
    text: string;
    onChange?: (value: keyof T, direction: SortDirection) => void;
}

export type Sort<T> = {
    value: keyof T;
    sortDirection?: SortDirection,
}

export type SortDirection = "asc" | "desc";
export const SortBy = <T,>({value, sortDirection = "asc", onChange, text}: SortByProps<T>) => {
    const [sortDirectionState, setSortDirectionState] = useState(sortDirection);

    const onToggle = () => {
        const newDirection = sortDirectionState === 'asc' ? 'desc' : 'asc';
        setSortDirectionState(newDirection);
        onChange?.(value, newDirection);
    }

    return (
        <button
            className="mr-2 inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-sm font-medium text-slate-700 shadow-sm ring-1 ring-slate-200 transition-colors hover:bg-slate-50 hover:text-slate-900"
            onClick={onToggle}>
            {text}
            {sortDirectionState === 'desc' ? "▲": "▼"}
        </button>
    )
}