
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
            <label>
                Empfänger
                <input
                    className="border-solid border-black outline"
                    value={searchWord}
                    onChange={handleChange}
                    type="text"
                />
            </label>
        </form>
    );
};
