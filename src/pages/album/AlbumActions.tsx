import type {SpotifyAlbumDetails} from "../../features/spotify/api/spotify.ts";
import QuickEarmarkButton from "../../features/earmark/components/buttons/QuickEarmarkButton.tsx";
import DeleteEarmarkButton from "../../features/earmark/components/buttons/DeleteEarmarkButton.tsx";
import CreateOrEditEarmarkButton from "../../features/earmark/components/buttons/CreateOrEditEarmarkButton.tsx";
import styles from "./AlbumPage.module.css"
import ListenedEarmarkButton from "../../features/earmark/components/buttons/ListenedEarmarkButton.tsx";
import EarmarkDateLabel from "../../features/earmark/components/EarmarkDateLabel.tsx";
import type {Earmark} from "../../features/earmark/api/earmark.ts";

export default function AlbumActions({album, earmark}: { album: SpotifyAlbumDetails, earmark: Earmark | undefined }) {
    return <div className={styles.actions}>
        <div className={styles.earmarkStatus}>
            {earmark && <EarmarkDateLabel earmark={earmark}/>}
            <QuickEarmarkButton spotifyAlbumId={album.id} label="Quick earmark" albumName={album.name}/>
            {
                earmark &&
                <ListenedEarmarkButton spotifyAlbumId={album.id} albumName={album.name} earmark={earmark}/>
            }
        </div>
        <div className={styles.iconGroup}>
            <CreateOrEditEarmarkButton spotifyAlbumId={album.id}/>
            {
                earmark && <DeleteEarmarkButton spotifyAlbumId={album.id} albumName={album.name} withConfirmation
                                                earmark={earmark}/>
            }
        </div>
    </div>
}