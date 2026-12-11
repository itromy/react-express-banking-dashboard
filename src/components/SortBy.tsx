import { useState } from "react";

export type SortByProps<T> = Sort<T> & {
    text: string;
    onChange?: (value: keyof T, direction: SortDirection) => void;
    active?: boolean;
}

export type Sort<T> = {
    value: keyof T;
    direction: SortDirection,
}

export type SortDirection = "asc" | "desc";
export const SortBy = <T,>({value, direction, onChange, text, active}: SortByProps<T>) => {
    const [sortDirectionState, setSortDirectionState] = useState(direction);

    const onToggle = () => {
        const newDirection = sortDirectionState === 'asc' ? 'desc' : 'asc';
        setSortDirectionState(newDirection);
        onChange?.(value, newDirection);
    }

    return (
        <button
            className={`mr-2 inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium shadow-sm transition-colors ${
                active
                    ? "bg-blue-600 text-white hover:bg-blue-700"
                    : "bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-50 hover:text-slate-900"
            }`}
            onClick={onToggle}>
            {text}
            {sortDirectionState === 'asc' ? "▲": "▼"}
        </button>
    )
}