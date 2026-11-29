import {useSearchParams} from "react-router";
import {DEFAULT_EARMARK_SORT, type EarmarkSort, isEarmarkSort, SORT_PARAM} from "../utils/earmarkSort.ts";
import {SEARCH_PARAM} from "../api/earmark.ts";
import {
    type EarmarkRating,
    type EarmarkStatus,
    FILTER_PARAMS,
    parseHas,
    parseRatingFilter,
    parseStatus
} from "../utils/filter.ts";

export default function useEarmarkListParams() {
    const [searchParams, setSearchParams] = useSearchParams();

    const sortInput = searchParams.get(SORT_PARAM);
    const sort = isEarmarkSort(sortInput) ? sortInput : DEFAULT_EARMARK_SORT;

    const searchInput = searchParams.get(SEARCH_PARAM) ?? "";

    const status = parseStatus(searchParams.get(FILTER_PARAMS.status));
    const hasNote = parseHas(searchParams.get(FILTER_PARAMS.hasNote));
    const hasReview = parseHas(searchParams.get(FILTER_PARAMS.hasReview));
    const rating = parseRatingFilter(searchParams.get(FILTER_PARAMS.rating));

    const clearFilters = () => removeParams(Object.values(FILTER_PARAMS));

    function updateParam(key: string, value: string | undefined) {
        setSearchParams((prev) => {
            const params = new URLSearchParams(prev);

            if (value) {
                params.set(key, value);
            } else {
                params.delete(key);
            }

            return params;
        }, {replace: true});
    }

    function removeParams(keys: string[]) {
        setSearchParams((prev) => {
            const params = new URLSearchParams(prev);
            keys.forEach((key) => params.delete(key));

            return params;
        }, {replace: true});
    }

    const resetAll = () => removeParams([SORT_PARAM, SEARCH_PARAM, ...Object.values(FILTER_PARAMS)]);
    const isDefaultView = sort === DEFAULT_EARMARK_SORT && searchInput === ""
        && status === undefined && hasNote === undefined && hasReview === undefined && rating === undefined;

    return {
        sort,
        searchInput,
        status,
        hasNote,
        hasReview,
        rating,
        setSort: (next: EarmarkSort) => updateParam(SORT_PARAM, next),
        setSearch: (next: string) => updateParam(SEARCH_PARAM, next),
        setStatus: (next: EarmarkStatus | undefined) => updateParam(FILTER_PARAMS.status, next),
        setHasNote: (next: boolean | undefined) => updateParam(FILTER_PARAMS.hasNote, next?.toString()),
        setHasReview: (next: boolean | undefined) => updateParam(FILTER_PARAMS.hasReview, next?.toString()),
        setRating: (next: EarmarkRating | undefined) => updateParam(FILTER_PARAMS.rating, next),
        clearFilters,
        resetAll,
        isDefaultView
    };
}