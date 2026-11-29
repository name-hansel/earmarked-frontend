import styles from "./Earmarks.module.css";
import {useDebounce} from "../../../hooks/useDebounce.ts";
import EarmarksSortDropdown from "../components/earmarks/EarmarksSortDropdown.tsx";
import EarmarksContent from "../components/earmarks/EarmarksContent.tsx";
import SearchInput from "../../../components/search/SearchInput.tsx";
import EarmarksFilter from "../components/earmarks/EarmarksFilter.tsx";
import {useDocumentTitle} from "../../../hooks/useDocumentTitle.ts";
import Page from "../../../components/page/Page.tsx";
import useEarmarkListParams from "../hooks/useEarmarkListParams.ts";
import {ResetIcon} from "../../../components/Icon.tsx";

export default function Earmarks() {
    useDocumentTitle("Your earmarks")

    const {
        sort, searchInput, status, hasNote, hasReview, rating,
        setSort, setSearch, setStatus, setHasNote, setHasReview, setRating, clearFilters, resetAll, isDefaultView
    } = useEarmarkListParams();
    const debouncedQ = useDebounce(searchInput.trim(), 500);

    return <Page>
        <div className={styles.header}>
            <div className={styles.titleRow}>
                <h1 className={styles.title}>Your earmarks</h1>
                <button type="button" className={styles.reset} disabled={isDefaultView}
                        aria-label="Reset search, filters and sort" onClick={resetAll}>
                    <ResetIcon className={styles.resetIcon}/>
                    Reset
                </button>
            </div>
            <div className={styles.search}>
                <SearchInput
                    value={searchInput}
                    onChange={setSearch}
                    onClear={() => setSearch("")}
                    clearLabel="Clear search"
                    alwaysShowClear
                    placeholder="Search album, artist or note"
                    aria-label="Search earmarks"
                    maxLength={100}
                />
            </div>
            <div className={styles.controls}>
                <div className={styles.sort}>
                    <EarmarksSortDropdown sort={sort} handleSortChange={setSort}/>
                </div>
                <EarmarksFilter
                    status={status}
                    hasNote={hasNote}
                    hasReview={hasReview}
                    rating={rating}
                    onStatusChange={setStatus}
                    onHasNoteChange={setHasNote}
                    onHasReviewChange={setHasReview}
                    onRatingChange={setRating}
                    onClear={clearFilters}
                />
            </div>
        </div>
        <EarmarksContent sort={sort} q={debouncedQ} status={status} hasNote={hasNote} hasReview={hasReview}
                         rating={rating}/>
    </Page>
}

