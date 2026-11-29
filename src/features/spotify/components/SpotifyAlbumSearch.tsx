import styles from "./SpotifyAlbumSearch.module.css";
import SearchInput from "../../../components/search/SearchInput.tsx";
import {type AlbumSearchState, useAlbumSearch} from "../hooks/useAlbumSearch.ts";
import PageLoader from "../../../components/page-loader/PageLoader.tsx";
import SpotifySearchResults from "./SpotifySearchResults.tsx";
import {getSearchErrorMessage} from "../utils/getSearchErrorMessage.ts";

export default function SpotifyAlbumSearch({input, debouncedInput, onInputChange}: {
    input: string;
    onInputChange: (value: string) => void;
    debouncedInput: string;
}) {
    const search = useAlbumSearch(input, debouncedInput);

    return <section className={styles.search}>
        <SearchInput value={input} onChange={onInputChange} onClear={() => onInputChange("")}
                     clearLabel="Clear search" placeholder="Search albums..." aria-label="Search albums"/>
        <SearchBody search={search}/>
    </section>
}

function SearchBody({search}: { search: AlbumSearchState }) {
    switch (search.status) {
        case "pending":
            return <PageLoader/>;
        case "error":
            return <p role="alert">{getSearchErrorMessage(search.error)}</p>;
        case "empty":
            return <p>No albums found.</p>;
        case "results":
            return <SpotifySearchResults albums={search.albums}/>;
        case "idle":
            return null;
    }
}