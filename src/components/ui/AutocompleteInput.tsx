import React, { useEffect, useId, useMemo, useRef, useState } from 'react';
import { Search, X } from 'lucide-react';
import { useLocale } from '../../i18n/useLocale';
import { filterEntitiesBySearch } from '../../utils/geo';

export interface AutocompleteOption {
  id: string;
  namePt: string;
  aliases: string[];
  subtitlePt?: string;
}

export interface AutocompleteInputProps<T extends AutocompleteOption> {
  items: T[];
  onSelect: (item: T) => void;
  placeholderPt?: string;
  ariaLabelPt?: string;
  maxResults?: number;
  clearOnSelect?: boolean;
  initialValue?: string;
  disabled?: boolean;
}

export function AutocompleteInput<T extends AutocompleteOption>({
  items,
  onSelect,
  placeholderPt,
  ariaLabelPt,
  maxResults = 12,
  clearOnSelect = false,
  initialValue = '',
  disabled = false,
}: AutocompleteInputProps<T>) {
  const { t } = useLocale();
  const resolvedPlaceholder = placeholderPt ?? t('daily.primary.placeholderModern');
  const resolvedAriaLabel = ariaLabelPt ?? t('common.search');
  const listboxId = useId();
  const [query, setQuery] = useState(initialValue);
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const containerRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  const suggestions = useMemo(() => {
    if (!query.trim()) return items.slice(0, maxResults);
    return filterEntitiesBySearch(items, query, maxResults);
  }, [items, query, maxResults]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, items]);

  const safeActiveIndex =
    suggestions.length > 0 ? Math.min(activeIndex, suggestions.length - 1) : 0;

  useEffect(() => {
    if (!isOpen || !listRef.current) return;
    const activeEl = listRef.current.children[safeActiveIndex] as
      | HTMLElement
      | undefined;
    if (activeEl && typeof activeEl.scrollIntoView === 'function') {
      activeEl.scrollIntoView({ block: 'nearest' });
    }
  }, [safeActiveIndex, isOpen]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const commitSelection = (item: T) => {
    onSelect(item);
    setQuery(clearOnSelect ? '' : item.namePt);
    setIsOpen(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape') {
      setIsOpen(false);
      return;
    }

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (!isOpen) {
        setIsOpen(true);
        setActiveIndex(0);
        return;
      }
      if (suggestions.length > 0) {
        setActiveIndex((prev) => (prev + 1) % suggestions.length);
      }
      return;
    }

    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (!isOpen) {
        setIsOpen(true);
        setActiveIndex(Math.max(0, suggestions.length - 1));
        return;
      }
      if (suggestions.length > 0) {
        setActiveIndex(
          (prev) => (prev - 1 + suggestions.length) % suggestions.length
        );
      }
      return;
    }

    if (e.key === 'Enter') {
      if (isOpen && suggestions[safeActiveIndex]) {
        e.preventDefault();
        commitSelection(suggestions[safeActiveIndex]);
      } else if (suggestions.length === 1) {
        e.preventDefault();
        commitSelection(suggestions[0]);
      }
    }
  };

  return (
    <div ref={containerRef} className="relative w-full">
      <div className="relative flex items-center">
        <Search
          className="pointer-events-none absolute left-3.5 h-4 w-4 text-slate-400"
          aria-hidden="true"
        />
        <input
          type="text"
          role="combobox"
          aria-expanded={isOpen}
          aria-controls={isOpen ? listboxId : undefined}
          aria-autocomplete="list"
          aria-label={resolvedAriaLabel}
          aria-activedescendant={
            isOpen && suggestions[safeActiveIndex]
              ? `${listboxId}-opt-${suggestions[safeActiveIndex].id}`
              : undefined
          }
          disabled={disabled}
          value={query}
          placeholder={resolvedPlaceholder}
          onFocus={() => setIsOpen(true)}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
          }}
          onKeyDown={handleKeyDown}
          className="w-full rounded-xl border border-[#2a3852] bg-[#0f172a] py-2.5 pl-10 pr-9 text-sm text-slate-100 placeholder-slate-400 transition-colors focus:border-[#2563eb] focus:outline-none focus:ring-2 focus:ring-[#2563eb]/40 disabled:cursor-not-allowed disabled:opacity-50"
        />
        {query && !disabled && (
          <button
            type="button"
            aria-label={t('common.clearSearch')}
            onClick={() => {
              setQuery('');
              setIsOpen(true);
            }}
            className="absolute right-2.5 rounded-md p-1 text-slate-400 hover:bg-[#1e293b] hover:text-slate-100"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {isOpen && (
        <ul
          ref={listRef}
          id={listboxId}
          role="listbox"
          className="absolute z-40 mt-1.5 max-h-64 w-full overflow-y-auto rounded-xl border border-[#2a3852] bg-[#162032] p-1 shadow-2xl"
        >
          {suggestions.length === 0 ? (
            <li className="px-3 py-2.5 text-center text-xs text-slate-400">
              {t('common.noResultsFor', { query })}
            </li>
          ) : (
            suggestions.map((item, idx) => {
              const isHighlighted = idx === safeActiveIndex;
              return (
                <li
                  key={item.id}
                  id={`${listboxId}-opt-${item.id}`}
                  role="option"
                  aria-selected={isHighlighted}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onMouseDown={(e) => {
                    e.preventDefault();
                    commitSelection(item);
                  }}
                  className={`flex cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-sm transition-colors ${
                    isHighlighted
                      ? 'bg-[#2563eb] text-white'
                      : 'text-slate-200 hover:bg-[#1e293b]'
                  }`}
                >
                  <span className="font-medium">{item.namePt}</span>
                  {item.subtitlePt && (
                    <span
                      className={`ml-2 tabular-nums text-xs ${
                        isHighlighted ? 'text-blue-100' : 'text-slate-400'
                      }`}
                    >
                      {item.subtitlePt}
                    </span>
                  )}
                </li>
              );
            })
          )}
        </ul>
      )}
    </div>
  );
}
