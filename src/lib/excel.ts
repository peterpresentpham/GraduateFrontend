export interface ExportColumn<T> {
  header: string;
  value: (row: T) => string | number | boolean | null | undefined;
}

/** Download rows as an .xlsx file. The library is only loaded when somebody exports. */
export async function exportExcel<T>(name: string, columns: ExportColumn<T>[], rows: readonly T[]) {
  const { default: writeExcelFile } = await import('write-excel-file/browser');
  await writeExcelFile([
    columns.map((column) => ({ value: column.header, fontWeight: 'bold' as const })),
    ...rows.map((row) => columns.map((column) => ({ value: column.value(row) ?? undefined }))),
  ]).toFile(`${name}.xlsx`);
}

/** Read the first sheet of an .xlsx file as rows of cells. */
export async function readExcel(file: File) {
  const { readSheet } = await import('read-excel-file/browser');
  return (await readSheet(file)) as unknown[][];
}
