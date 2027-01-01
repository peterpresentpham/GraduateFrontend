import {
  type ColumnDef,
  columnFilteringFeature,
  columnGroupingFeature,
  createExpandedRowModel,
  createFilteredRowModel,
  createGroupedRowModel,
  createPaginatedRowModel,
  createSortedRowModel,
  globalFilteringFeature,
  rowExpandingFeature,
  rowPaginationFeature,
  rowSortingFeature,
  tableFeatures,
  useTable,
} from '@tanstack/react-table';
import { type ReactNode, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FaFileExport } from 'react-icons/fa';
import { toast } from 'react-toastify';
import { exportExcel } from '../lib/excel';

type Value = string | number | boolean | null;

export interface TableColumn<T> {
  key: string;
  header: string;
  value: (row: T) => Value;
  cell?: (row: T) => ReactNode;
  align?: 'left' | 'center' | 'right';
  /** Left out on screen but part of the Excel file. */
  exportOnly?: boolean;
  /** Only on screen, for buttons and the like. */
  screenOnly?: boolean;
}

interface Props<T> {
  label: string;
  rows: readonly T[];
  rowKey: (row: T) => string;
  columns: TableColumn<T>[];
  initialSort?: { key: string; descending?: boolean };
  exportName?: string;
  selectedKey?: string | null;
  onSelect?: (row: T) => void;
  /** Column to group by; `groupSummary` adds text next to the name of each group. */
  groupBy?: string;
  groupSummary?: (rows: T[]) => ReactNode;
  toolbar?: ReactNode;
}

const PAGE_SIZES = [10, 20, 50];
const ALIGN = { left: 'text-left', center: 'text-center', right: 'text-right' };

const compare = (a: unknown, b: unknown) => {
  if (a === b) return 0;
  if (a === null || a === undefined) return -1;
  if (b === null || b === undefined) return 1;
  if (typeof a === 'number' && typeof b === 'number') return a - b;
  return String(a).localeCompare(String(b), 'vi', { numeric: true });
};

/** Lower case without accents, so that "tran thi binh" finds "Trần Thị Bình". */
const fold = (value: unknown) =>
  String(value ?? '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .replaceAll('đ', 'd');

const features = tableFeatures({
  columnFilteringFeature,
  globalFilteringFeature,
  filteredRowModel: createFilteredRowModel(),
  rowSortingFeature,
  sortedRowModel: createSortedRowModel(),
  columnGroupingFeature,
  groupedRowModel: createGroupedRowModel(),
  rowExpandingFeature,
  expandedRowModel: createExpandedRowModel(),
  rowPaginationFeature,
  paginatedRowModel: createPaginatedRowModel(),
});

export function DataTable<T extends object>({
  label,
  rows,
  rowKey,
  columns,
  initialSort,
  exportName,
  selectedKey,
  onSelect,
  groupBy,
  groupSummary,
  toolbar,
}: Props<T>) {
  const { t } = useTranslation();
  const visible = columns.filter((column) => !column.exportOnly && column.key !== groupBy);

  const definitions = useMemo<ColumnDef<typeof features, T>[]>(
    () =>
      columns.map((column) => ({
        id: column.key,
        accessorFn: column.value,
        sortFn: (a, b, id) => compare(a.getValue(id), b.getValue(id)),
        enableSorting: !column.screenOnly,
        enableGlobalFilter: !column.screenOnly,
      })),
    [columns]
  );
  // Only read when the table is created.
  const [initialState] = useState(() => ({
    sorting: initialSort ? [{ id: initialSort.key, desc: initialSort.descending ?? false }] : [],
    grouping: groupBy ? [groupBy] : [],
    expanded: true as const,
    pagination: { pageIndex: 0, pageSize: groupBy ? 20 : 10 },
    globalFilter: '',
  }));
  const table = useTable({
    features,
    columns: definitions,
    data: rows,
    getRowId: rowKey,
    globalFilterFn: (row, id, text) => fold(row.getValue(id)).includes(fold(text)),
    getColumnCanGlobalFilter: () => true,
    paginateExpandedRows: true,
    autoResetExpanded: false,
    initialState,
  });

  const { sorting, pagination, globalFilter } = table.state;
  const pageRows = table.getRowModel().rows;
  const filtered = table.getFilteredRowModel().rows;
  const pageCount = Math.max(table.getPageCount(), 1);

  const onExport = async () => {
    try {
      await exportExcel(
        exportName!,
        columns.filter((column) => !column.screenOnly),
        filtered.map((row) => row.original)
      );
    } catch {
      toast.error(t('fail'));
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="flex flex-wrap items-end gap-3">{toolbar}</div>
        <div className="flex gap-2">
          <input
            type="search"
            className="field w-56"
            placeholder={t('search')}
            aria-label={`${t('search')}: ${label}`}
            value={String(globalFilter ?? '')}
            onChange={(event) => table.setGlobalFilter(event.target.value)}
          />
          {exportName && (
            <button type="button" className="btn btn-secondary" onClick={() => void onExport()}>
              <FaFileExport aria-hidden /> Excel
            </button>
          )}
        </div>
      </div>

      <div className="overflow-x-auto rounded-md border border-primary-300">
        <table className="w-full border-collapse" aria-label={label}>
          <thead className="bg-primary-200">
            <tr>
              {visible.map((column) => {
                const sort = sorting.find((item) => item.id === column.key);
                return (
                  <th
                    key={column.key}
                    scope="col"
                    aria-sort={sort ? (sort.desc ? 'descending' : 'ascending') : undefined}
                    className={`px-3 py-2 ${ALIGN[column.align ?? 'left']}`}
                  >
                    {column.screenOnly ? (
                      column.header
                    ) : (
                      <button
                        type="button"
                        className="[text-align:inherit] font-semibold"
                        onClick={() => table.getColumn(column.key)?.toggleSorting()}
                      >
                        {column.header}
                        <span aria-hidden className="inline-block w-4 text-center">
                          {sort ? (sort.desc ? '↓' : '↑') : ''}
                        </span>
                      </button>
                    )}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {pageRows.map((row) => {
              if (groupBy && row.getIsGrouped()) {
                const leaves = row.getLeafRows().map((leaf) => leaf.original);
                return (
                  <tr key={row.id} className="border-t border-primary-300 bg-primary-200">
                    <th
                      scope="rowgroup"
                      colSpan={visible.length}
                      className="px-3 py-2 text-left font-normal"
                    >
                      <button
                        type="button"
                        aria-expanded={row.getIsExpanded()}
                        onClick={() => row.toggleExpanded()}
                      >
                        <span aria-hidden className="inline-block w-5">
                          {row.getIsExpanded() ? '▾' : '▸'}
                        </span>
                        <b>{String(row.getValue(groupBy))}</b>
                      </button>
                      <span className="ml-3 text-primary-700">{groupSummary?.(leaves)}</span>
                    </th>
                  </tr>
                );
              }
              const isSelected = selectedKey === row.id;
              return (
                <tr
                  key={row.id}
                  aria-selected={onSelect ? isSelected : undefined}
                  className={`border-t border-primary-300 ${onSelect ? 'cursor-pointer hover:bg-primary-200' : ''} ${isSelected ? 'bg-primary-200' : ''}`}
                  onClick={onSelect && (() => onSelect(row.original))}
                >
                  {visible.map((column, index) => {
                    const content = column.cell
                      ? column.cell(row.original)
                      : (column.value(row.original) ?? '');
                    return (
                      <td key={column.key} className={`px-3 py-2 ${ALIGN[column.align ?? 'left']}`}>
                        {onSelect && index === 0 ? (
                          // The keyboard's way to select a row; clicks anywhere on it work too.
                          <button type="button" className="text-left">
                            {content}
                          </button>
                        ) : (
                          content
                        )}
                      </td>
                    );
                  })}
                </tr>
              );
            })}
            {pageRows.length === 0 && (
              <tr>
                <td colSpan={visible.length} className="p-6 text-center text-primary-700">
                  {t('noData')}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
        <label className="flex items-center gap-2">
          {t('rowsPerPage')}
          <select
            className="field w-auto"
            value={pagination.pageSize}
            onChange={(event) => table.setPageSize(Number(event.target.value))}
          >
            {PAGE_SIZES.map((size) => (
              <option key={size}>{size}</option>
            ))}
          </select>
        </label>
        <div className="flex items-center gap-3">
          <span>{t('rowCount', { count: filtered.length })}</span>
          <button
            type="button"
            className="btn btn-secondary"
            aria-label={t('previousPage')}
            disabled={!table.getCanPreviousPage()}
            onClick={() => table.previousPage()}
          >
            ‹
          </button>
          <span>
            {pagination.pageIndex + 1} / {pageCount}
          </span>
          <button
            type="button"
            className="btn btn-secondary"
            aria-label={t('nextPage')}
            disabled={!table.getCanNextPage()}
            onClick={() => table.nextPage()}
          >
            ›
          </button>
        </div>
      </div>
    </div>
  );
}
