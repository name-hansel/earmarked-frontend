import {useLocation, useParams} from "react-router";
import {useSpotifyAlbum} from "../../features/spotify/hooks/useSpotifyAlbum.ts";
import {isAxiosError} from "axios";
import type {ApiErrorBody} from "../../lib/errors.ts";
import EarmarkNote from "../../features/earmark/components/card/EarmarkNote.tsx";
import styles from "./AlbumPage.module.css";
import {pickImage} from "../../utils/pickImage.ts";
import SpotifyLogoLink from "../../components/spotify/SpotifyLogoLink.tsx";
import PageLoader from "../../components/page-loader/PageLoader.tsx";
import CoverImage from "../../components/image/CoverImage.tsx";
import AlbumTracks from "./AlbumTracks.tsx";
import AlbumActions from "./AlbumActions.tsx";
import AlbumMetadata from "./AlbumMetadata.tsx";
import {useDocumentTitle} from "../../hooks/useDocumentTitle.ts";
import BackLink from "../../components/back-link/BackLink.tsx";
import Page from "../../components/page/Page.tsx";
import EarmarkReview from "../../features/earmark/components/card/EarmarkReview.tsx";
import {useAlbumEarmark} from "../../features/earmark/hooks/useAlbumEarmark.ts";

export default function AlbumPage() {
    const location = useLocation();
    const {spotifyAlbumId} = useParams<{ spotifyAlbumId: string }>();
    const backTo = (location.state as { from?: string } | null)?.from ?? "/";

    if (!spotifyAlbumId) {
        return <AlbumAlert backTo={backTo} message="Album not found."/>;
    }

    return <AlbumPageContent spotifyAlbumId={spotifyAlbumId} backTo={backTo}/>;
}


function AlbumAlert({backTo, message}: { backTo: string; message: string }) {
    return <Page>
        <BackLink backTo={backTo}/>
        <p className={styles.alert} role="alert">{message}</p>
    </Page>;
}

function AlbumPageContent({spotifyAlbumId, backTo}: { spotifyAlbumId: string; backTo: string }) {
    const {data: album, isPending, isError, error} = useSpotifyAlbum(spotifyAlbumId);
    const {
        data: earmarkResponse,
        isPending: isEarmarkPending,
        isError: isEarmarkError
    } = useAlbumEarmark(spotifyAlbumId);
    const earmark = earmarkResponse?.earmark ?? undefined;

    useDocumentTitle(album?.name);

    if (isPending || isEarmarkPending) {
        return <Page>
            <PageLoader label="Loading album..."/>
        </Page>;
    }

    if (isError || isEarmarkError) {
        const code = isAxiosError<ApiErrorBody>(error) ? error.response?.data?.code : undefined;
        const notFound = code === "ALBUM_NOT_FOUND" || code === "VALIDATION_ERROR";

        return <AlbumAlert backTo={backTo}
                           message={notFound ? "Album not found." : "Couldn't load this album. Please try again."}/>;
    }

    return <Page>
        <BackLink backTo={backTo}/>
        <div className={styles.hero}>
            <div className={styles.imageRow}>
                <CoverImage image={pickImage(album.images, 640)} alt={`Cover of ${album.name}`}
                            className={styles.cover}/>
                <SpotifyLogoLink className={styles.spotify} url={album.spotifyUrl}/>
            </div>
            <div className={styles.info}>
                <AlbumMetadata album={album}/>
                {earmark && <EarmarkNote earmark={earmark}/>}
                <AlbumActions album={album} earmark={earmark}/>
            </div>
        </div>
        {earmark && <EarmarkReview earmark={earmark}/>}
        <AlbumTracks album={album}/>
    </Page>;
}