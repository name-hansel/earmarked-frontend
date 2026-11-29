import {SEARCH_PARAM} from "../../earmark/api/earmark.ts";
import {useSearchParams} from "react-router";
import {useEffect, useRef, useState} from "react";
import {useDebounce} from "../../../hooks/useDebounce.ts";

export const isSearchable = (value: string) => value.trim().length > 1;

export default function useSearchInput() {
    const [searchParams, setSearchParams] = useSearchParams();
    const urlQuery = searchParams.get(SEARCH_PARAM) ?? "";

    const [input, setInput] = useState(urlQuery);
    const debouncedInput = useDebounce(input, 500);

    // The last value this hook wrote to the URL, so the URL -> input effect can tell
    // our own writes from outside changes (Home link, back/forward).
    const lastWrittenRef = useRef(urlQuery);

    // debounced input -> URL
    useEffect(() => {
        const next = debouncedInput.trim();
        if (next !== input.trim()) return;
        if (next === lastWrittenRef.current) return;

        lastWrittenRef.current = next;
        setSearchParams(next ? {[SEARCH_PARAM]: next} : {}, {replace: true});
    }, [debouncedInput, input, setSearchParams]);

    // URL -> input: only for changes we didn't make (Home link, back/forward)
    useEffect(() => {
        if (urlQuery === lastWrittenRef.current) return;
        lastWrittenRef.current = urlQuery;
        setInput(urlQuery);
    }, [urlQuery]);

    return {input, setInput, debouncedInput};
}