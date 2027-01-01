import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, it, vi } from 'vitest';
import '../i18n';
import { DataTable, type TableColumn } from './DataTable';

interface Row {
  id: string;
  name: string;
  score: number | null;
  team: string;
}

const rows: Row[] = Array.from({ length: 12 }, (_, index) => ({
  id: String(index),
  name: index === 11 ? 'Trần Thị Đào' : `Người ${index}`,
  score: index === 3 ? null : index,
  team: index % 2 ? 'B' : 'A',
}));
const columns: TableColumn<Row>[] = [
  { key: 'team', header: 'Team', value: (row) => row.team },
  { key: 'name', header: 'Name', value: (row) => row.name },
  { key: 'score', header: 'Score', value: (row) => row.score },
];
const bodyRows = () => screen.getAllByRole('row').slice(1);

it('sorts numbers as numbers, searches without accents and pages', async () => {
  const user = userEvent.setup();
  render(
    <DataTable
      label="People"
      rows={rows}
      rowKey={(row) => row.id}
      columns={columns}
      initialSort={{ key: 'score', descending: true }}
    />
  );
  expect(bodyRows()).toHaveLength(10);
  expect(within(bodyRows()[0]!).getByText('Trần Thị Đào')).toBeVisible();
  await user.click(screen.getByRole('button', { name: 'Trang sau' }));
  expect(bodyRows()).toHaveLength(2);

  await user.type(screen.getByRole('searchbox'), 'tran thi dao');
  expect(bodyRows()).toHaveLength(1);
  await user.type(screen.getByRole('searchbox'), 'zzz');
  expect(screen.getByText('Không có dữ liệu')).toBeVisible();
});

it('groups rows and selects with the keyboard', async () => {
  const user = userEvent.setup();
  const onSelect = vi.fn<(row: Row) => void>();
  render(
    <DataTable
      label="People"
      rows={rows}
      rowKey={(row) => row.id}
      columns={columns}
      groupBy="team"
      groupSummary={(items) => `${items.length} people`}
      onSelect={onSelect}
    />
  );
  expect(screen.getAllByText('6 people')).toHaveLength(2);
  expect(bodyRows()).toHaveLength(14);
  await user.click(screen.getByRole('button', { name: 'A' }));
  expect(bodyRows()).toHaveLength(8);
  screen.getByRole('button', { name: 'Người 1' }).focus();
  await user.keyboard('{Enter}');
  expect(onSelect).toHaveBeenCalledExactlyOnceWith(rows[1]);
});
