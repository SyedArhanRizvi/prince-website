"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import type { Category } from "@/public/blogs/blogs";
import {
    blogsHref,
    categories,
    sortOptions,
    toggleCategory,
    type SortOrder,
} from "@/lib/blog-filters";

type Props = {
    selected: Category[];
    sort: SortOrder;
    q: string;
    counts: Partial<Record<Category, number>>;
};

export default function MobileFilters({ selected, sort, q, counts }: Props) {
    const router = useRouter();
    const dialogRef = useRef<HTMLDialogElement>(null);
    const [sheet, setSheet] = useState<"sort" | "filter" | null>(null);
    const [tab, setTab] = useState<"category" | "sort">("category");
    // Apply dabane tak selection sirf yahan rehta hai
    const [draft, setDraft] = useState<Category[]>(selected);
    const [draftSort, setDraftSort] = useState<SortOrder>(sort);

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!sheet || !dialog) return;
        if (!dialog.open) dialog.showModal();
        document.body.style.overflow = "hidden";
        return () => {
            document.body.style.overflow = "";
        };
    }, [sheet]);

    const close = () => {
        dialogRef.current?.close();
        setSheet(null);
    };

    const go = (nextSelected: Category[], nextSort: SortOrder) => {
        close();
        router.push(blogsHref({ selected: nextSelected, q, sort: nextSort }), { scroll: false });
    };

    const openFilter = () => {
        setDraft(selected);
        setDraftSort(sort);
        setTab("category");
        setSheet("filter");
    };

    const sortRows = (value: SortOrder, onPick: (v: SortOrder) => void) =>
        sortOptions.map((o) => (
            <label key={o.value} className="flex items-center justify-between gap-3 px-4 py-4">
                <span className="text-(--color-heading)">{o.label}</span>
                <input
                    type="radio"
                    name="sort"
                    checked={value === o.value}
                    onChange={() => onPick(o.value)}
                    // pehle se selected option tap karne par bhi sheet band ho
                    onClick={() => value === o.value && onPick(o.value)}
                    className="size-5 accent-(--color-button)"
                />
            </label>
        ));

    return (
        <>
            {/* Bottom bar: Sort | Filter */}
            <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 divide-x divide-(--color-border) border-t border-(--color-border) bg-(--color-background) pb-[env(safe-area-inset-bottom)] lg:hidden">
                <button type="button" onClick={() => setSheet("sort")} className="py-4 font-medium text-(--color-heading)">
                    ⇅ Sort
                </button>
                <button type="button" onClick={openFilter} className="py-4 font-medium text-(--color-heading)">
                    ☰ Filter{selected.length > 0 && ` (${selected.length})`}
                </button>
            </div>

            <dialog
                ref={dialogRef}
                onClose={() => setSheet(null)}
                onClick={(e) => e.target === e.currentTarget && close()}
                aria-label={sheet === "filter" ? "Filter blogs" : "Sort blogs"}
                className={`fixed inset-x-0 bottom-0 m-0 w-full max-w-none flex-col bg-(--color-background) p-0 text-(--color-paragraph) backdrop:bg-black/50 open:flex ${
                    sheet === "filter"
                        ? "top-0 h-dvh max-h-none"
                        : "top-auto rounded-t-2xl"
                }`}
            >
                {sheet === "sort" && (
                    <div className="pb-[env(safe-area-inset-bottom)]">
                        <p className="border-b border-(--color-border) p-4 text-xs font-semibold uppercase tracking-wide text-(--color-muted)">
                            Sort by
                        </p>
                        {sortRows(sort, (v) => go(selected, v))}
                    </div>
                )}

                {sheet === "filter" && (
                    <>
                        <div className="flex items-center gap-3 border-b border-(--color-border) p-4">
                            <button type="button" onClick={close} aria-label="Close filters" className="text-2xl text-(--color-heading)">
                                ←
                            </button>
                            <h2 className="flex-1 text-2xl">Filters</h2>
                            <button
                                type="button"
                                onClick={() => {
                                    setDraft([]);
                                    setDraftSort("newest");
                                }}
                                className="text-sm font-medium text-(--color-bronze)"
                            >
                                Clear all
                            </button>
                        </div>

                        <div className="flex min-h-0 flex-1">
                            <div className="w-32 shrink-0 bg-(--color-surface)">
                                {(["category", "sort"] as const).map((t) => (
                                    <button
                                        key={t}
                                        type="button"
                                        onClick={() => setTab(t)}
                                        aria-pressed={tab === t}
                                        className={`w-full border-l-4 px-3 py-4 text-left text-sm ${
                                            tab === t
                                                ? "border-(--color-bronze) bg-(--color-background) font-semibold text-(--color-heading)"
                                                : "border-transparent"
                                        }`}
                                    >
                                        {t === "category" ? "Category" : "Sort by"}
                                    </button>
                                ))}
                            </div>

                            <div className="flex-1 overflow-y-auto">
                                {tab === "category"
                                    ? categories.map((c) => (
                                          <label key={c} className="flex items-center gap-3 px-4 py-3">
                                              <input
                                                  type="checkbox"
                                                  checked={draft.includes(c)}
                                                  onChange={() => setDraft(toggleCategory(draft, c))}
                                                  className="size-5 accent-(--color-button)"
                                              />
                                              <span className="flex-1 text-sm text-(--color-heading)">{c}</span>
                                              <span className="text-xs text-(--color-muted)">{counts[c] ?? 0}</span>
                                          </label>
                                      ))
                                    : sortRows(draftSort, setDraftSort)}
                            </div>
                        </div>

                        <div className="flex items-center gap-4 border-t border-(--color-border) p-4 pb-[calc(1rem+env(safe-area-inset-bottom))]">
                            <p className="flex-1 text-sm">{draft.length} selected</p>
                            <button
                                type="button"
                                onClick={() => go(draft, draftSort)}
                                className="rounded-full bg-(--color-button) px-10 py-3 font-medium text-(--color-button-text)"
                            >
                                Apply
                            </button>
                        </div>
                    </>
                )}
            </dialog>
        </>
    );
}