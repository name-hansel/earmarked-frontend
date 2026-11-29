import {useSpotifyAlbumSearch} from "./useSpotifyAlbumSearch.ts";
import type {SpotifyAlbum} from "../api/spotify.ts";
import {isSearchable} from "./useSearchInput.ts";

export type AlbumSearchState =
    | { status: "idle" }
    | { status: "pending" }
    | { status: "error"; error: Error }
    | { status: "empty" }
    | { status: "results"; albums: SpotifyAlbum[] };

export function useAlbumSearch(input: string, debouncedInput: string): AlbumSearchState {
    const {data: albums, isFetching, isError, error} = useSpotifyAlbumSearch(debouncedInput);

    if (!isSearchable(input)) {
        return {status: "idle"};
    }

    if (debouncedInput.trim() !== input.trim() || (isFetching && !albums)) {
        return {status: "pending"};
    }

    if (isError) {
        return {status: "error", error};
    }

    if (!albums) {
        return {status: "pending"};
    }

    return albums.length === 0 ? {status: "empty"} : {status: "results", albums};
}