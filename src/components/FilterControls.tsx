"use client";

import { Button, buttonVariants } from "@un-eosg/ui/components/button";
import { SearchInput } from "@un-eosg/ui/components/search-input";
import { Expand, FileText, Shrink } from "lucide-react";
import { filterControls } from "@/lib/styles";
import { cn } from "@/lib/utils";
import { useEffect, useRef } from "react";
import { ShowControl } from "./Filters";
import { FILTER_KEYS, type FilterKey, type Show } from "@/lib/filters";
import { HOVER_QUERY } from "@/lib/useCanHover";

interface FilterControlsProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onSearchEnter?: () => void;
  onReset: () => void;
  show: Show;
  onShowChange: (show: Show) => void;
  onFilterPreview: (key: FilterKey | null) => void;
  allExpanded: boolean;
  onToggleExpandAll: () => void;
}

export default function FilterControls({
  searchQuery,
  onSearchChange,
  onSearchEnter,
  onReset,
  show,
  onShowChange,
  onFilterPreview,
  allExpanded,
  onToggleExpandAll,
}: FilterControlsProps) {
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (window.matchMedia(HOVER_QUERY).matches) {
      searchRef.current?.focus();
    }
  }, []);

  const showControl =
    FILTER_KEYS.length > 0 ? (
      <ShowControl
        show={show}
        onShowChange={onShowChange}
        onPreview={onFilterPreview}
      />
    ) : null;

  return (
    <>
      <div className={filterControls.bar} data-controls-bar="">
        {/* The row is built from @un-eosg/ui controls, which keep their
          focus-visible rings (globals.css) */}
        <div className={filterControls.inner}>
          {/* Search — primary, takes all available space; its clear button
            empties the field (Escape too) */}
          <div className="min-w-0 flex-1 lg:max-w-sm">
            <SearchInput
              ref={searchRef}
              id="entity-search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") e.preventDefault();
                if (e.key === "Escape" && searchQuery) {
                  e.preventDefault();
                  onReset();
                }
              }}
              onKeyUp={(e) => {
                if (e.key === "Enter" && onSearchEnter) onSearchEnter();
              }}
              showClear
              onClear={() => {
                onReset();
                searchRef.current?.focus();
              }}
              placeholder="Search for UN System entities..."
              aria-label="Search for UN System entities by keyword"
              spellCheck={false}
              autoCorrect="off"
              autoCapitalize="off"
              className={filterControls.search}
            />
          </div>

          {/* Collapse all / Expand all (sections start expanded; no section has
            a toggle of its own) — secondary, icon-only below 1024 px so the
            search field keeps its width */}
          <Button
            variant="outline"
            size="lg"
            onClick={onToggleExpandAll}
            className={filterControls.button}
            aria-label={
              allExpanded ? "Collapse all sections" : "Expand all sections"
            }
          >
            {allExpanded ? <Shrink /> : <Expand />}
            <span className="hidden lg:inline">
              {allExpanded ? "Collapse all" : "Expand all"}
            </span>
          </Button>

          {/* View control (extended profile only) — in the row from 1024 px;
            below that in its own row under the sticky row (see below) */}
          {showControl && (
            <div className={filterControls.filters}>{showControl}</div>
          )}

          {/* PDF Version link — at the end of the row */}
          <a
            href="https://www.un.org/delegate/page/un-system-chart"
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              filterControls.button,
              "ms-auto",
            )}
            aria-label="View PDF version of the UN System Chart"
          >
            <FileText />
            <span className="hidden lg:inline">See PDF version →</span>
          </a>
        </div>
      </div>
      {/* Hidden from 1024 px (display: none), so only one view control is
        ever in the accessibility tree */}
      {showControl && (
        <div className={filterControls.filtersBelow}>{showControl}</div>
      )}
    </>
  );
}
