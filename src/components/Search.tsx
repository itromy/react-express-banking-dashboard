
import { useMemo, useState, useEffect } from "react";
import { debounce } from "../utils/debounce";

export type SearchProps = {
    value?: string;
    onChange: (value: string) => void;
};

export const Search = ({ value, onChange }: SearchProps) => {
    const [searchWord, setSearchWord] = useState(value ?? "");

    const debouncedSearch = useMemo(
        () => debounce(onChange, 400),
        [onChange]
    );

    useEffect(() => {
        debouncedSearch(searchWord);
    }, [searchWord, debouncedSearch]);

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setSearchWord(event.target.value);
    };

    return (
        <form>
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
