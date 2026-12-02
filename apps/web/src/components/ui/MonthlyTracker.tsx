import { useState } from 'react';
import { GlassCard } from './Primitives';
import {
  INITIAL_MONTH_CELLS,
  type CellLevel,
} from '../../showcase/fixtures/productivity';

export function MonthlyTrackerGrid() {
  const [rows, setRows] = useState(() =>
    ['Morning walk', 'Reading', 'Hydration'].map((name) => ({
      name,
      cells: [...INITIAL_MONTH_CELLS, 'empty' as CellLevel],
    })),
  );
  const cycle = (row: number, day: number) =>
    setRows((previous) =>
      previous.map((item, i) =>
        i !== row
          ? item
          : {
              ...item,
              cells: item.cells.map((value, d) =>
                d !== day ? value : value === 'complete' ? 'empty' : 'complete',
              ),
            },
      ),
    );
  return (
    <GlassCard className="space-y-3">
      <h3 className="font-heading font-semibold">December 2026</h3>
      <div
        className="tracker-scroll"
        tabIndex={0}
        role="region"
        aria-label="Monthly activity tracker, scroll horizontally"
      >
        <table className="tracker-table">
          <caption className="sr-only">Monthly activity completion</caption>
          <thead>
            <tr>
              <th scope="col">Activity</th>
              {Array.from({ length: 31 }, (_, i) => (
                <th scope="col" key={i}>
                  {i + 1}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, r) => (
              <tr key={row.name}>
                <th scope="row">{row.name}</th>
                {row.cells.map((state, d) => (
                  <td key={d}>
                    <button
                      type="button"
                      aria-label={`${row.name}, December ${d + 1}: ${state}`}
                      aria-pressed={state === 'complete'}
                      onClick={() => cycle(r, d)}
                      className={`tracker-cell ${state}`}
                    >
                      {state === 'complete'
                        ? '✓'
                        : state === 'partial'
                          ? '◐'
                          : state === 'missed'
                            ? '−'
                            : '·'}
                    </button>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-[var(--deone-text-secondary)]">
        ✓ Complete · ◐ Partial · − Missed · · Empty
      </p>
    </GlassCard>
  );
}
