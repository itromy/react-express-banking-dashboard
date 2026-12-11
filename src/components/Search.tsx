
import { useMemo, useState, useEffect, useRef } from "react";
import { debounce } from "../utils/debounce";

export type SearchProps = {
    value?: string;
    onChange: (value: string) => void;
};

export const Search = ({ value, onChange }: SearchProps) => {
    const [searchWord, setSearchWord] = useState(value ?? "");

    const onChangeRef = useRef(onChange);

    useEffect(() => {
        onChangeRef.current = onChange;
    }, [onChange]);

    const debouncedSearch = useMemo(
        () => debounce((word: string) => onChangeRef.current(word), 400),
        []
    );

    useEffect(() => {
        debouncedSearch(searchWord);
    }, [searchWord, debouncedSearch]);

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setSearchWord(event.target.value);
    };

    return (
        <form onSubmit={e => e.preventDefault()}>
            <label className="flex flex-col gap-1.5 text-sm font-medium text-slate-700">
                Empfänger
                <input
                    className="w-full rounded-xl bg-white px-4 py-2 text-sm text-slate-900 shadow-sm ring-1 ring-slate-200 outline-none transition placeholder:text-slate-400 focus:ring-2 focus:ring-slate-400"
                    placeholder="Nach Empfänger suchen…"
                    value={searchWord}
                    onChange={handleChange}
                    type="text"
                />
            </label>
        </form>
    );
};
