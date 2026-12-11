import { useEffect, useState } from "react";

type PaginationProps = {
    numberOfPages: number;
    active?: number;
    onChange?: (index: number) => void;
};

export const Pagination = ({ numberOfPages, active = 0, onChange }: PaginationProps) => {
    const [activeState, setActiveState] = useState<number>(active);

    useEffect(() => {
        setActiveState(active);
    }, [active]);
    useEffect(() => {
         onChange?.(activeState);
    }, [activeState])

    const handlePageChange = (pageIndex: number) => {
        setActiveState(pageIndex);
    }

    const handleForward = () => {
        setActiveState(prev => Math.min(prev + 1, numberOfPages - 1))
    }

    const handleBack = () => {
        setActiveState(prev => Math.max(prev - 1, 0))
    }

    return (
        <div className="flex items-center justify-center gap-1">
            <button
                aria-label="Zurück"
                disabled={activeState === 0}
                className={`mr-1 flex h-9 items-center justify-center rounded-lg bg-white px-3 text-sm font-medium text-slate-600 ring-1 ring-slate-200 transition-colors ${
                    activeState === 0
                        ? 'cursor-not-allowed opacity-40'
                        : 'hover:bg-slate-50 hover:text-slate-900'
                }`}
                onClick={handleBack}>{'<<'}</button>
            {Array.from({ length: numberOfPages }, (_, i) => (  
                <button
                    onClick={() => handlePageChange(i)}
                    key={i}
                    className={`flex size-9 items-center justify-center rounded-lg text-sm font-medium tabular-nums transition-colors ${
                        activeState === i
                            ? 'bg-blue-600 text-white shadow-sm hover:bg-blue-700'
                            : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-50 hover:text-slate-900'
                    }`}
                >
                    {i + 1}
                </button>
        
            ))}
            <button
                 disabled={activeState >= numberOfPages - 1}
                aria-label="Vor"
                className={`ml-1 flex h-9 items-center justify-center rounded-lg bg-white px-3 text-sm font-medium text-slate-600 ring-1 ring-slate-200 transition-colors ${
                    activeState >= numberOfPages - 1
                        ? 'cursor-not-allowed opacity-40'
                        : 'hover:bg-slate-50 hover:text-slate-900'
                }`}
                onClick={handleForward}>{'>>'}</button>
        </div>
    );
};