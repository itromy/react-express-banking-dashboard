import React, { useEffect, useState } from "react";

export type FilterProps = {
    items: FilterType[];
    active?: string,
    onChange: (value: string) => void; 
};

export type FilterType = {
    text: string;
    value: string;
}

export const Filter = React.memo(({
    items,
    active,
    onChange
}: FilterProps) => {
    const [activeFilter, setActiveFilter] = useState<string>(
        active ?? items[0]?.value ?? "all"
    );

    useEffect(() => {
        onChange(activeFilter)
    }, [activeFilter])


    if (items.length === 0) return null;
    
    const renderFilter = (filter: FilterType): React.ReactNode => {
        return (
            <li key={filter.value} className="flex-1"><button
                className={`w-full rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                    filter.value === activeFilter
                        ? "bg-white text-slate-900 shadow-sm ring-1 ring-slate-200"
                        : "text-slate-500 hover:bg-white/60 hover:text-slate-900"
                }`}
                onClick={() => setActiveFilter(filter.value)}>{filter.text}</button></li>
        );
    }

    return (
        <ul className="flex w-full gap-1 rounded-xl bg-slate-100 p-1">
            {items.map(renderFilter)}
        </ul>
    )
});