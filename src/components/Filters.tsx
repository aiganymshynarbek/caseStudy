export type FilterState = {
  query: string;
  faculty: string;
  semester: string;
  minRating: number;
};

type Props = {
  faculties: string[];
  semesters: number[];
  value: FilterState;
  onChange: (next: FilterState) => void;
};

export function Filters({ faculties, semesters, value, onChange }: Props) {
  return (
    <div className="filters">
      <input
        className="filter-input"
        type="text"
        placeholder="Search by code or title…"
        value={value.query}
        onChange={(e) => onChange({ ...value, query: e.target.value })}
      />
      <select
        className="filter-select"
        value={value.faculty}
        onChange={(e) => onChange({ ...value, faculty: e.target.value })}
      >
        <option value="">All faculties</option>
        {faculties.map((f) => (
          <option key={f} value={f}>
            {f}
          </option>
        ))}
      </select>
      <select
        className="filter-select"
        value={value.semester}
        onChange={(e) => onChange({ ...value, semester: e.target.value })}
      >
        <option value="">Any semester</option>
        {semesters.map((s) => (
          <option key={s} value={s}>
            Semester {s}
          </option>
        ))}
      </select>
      <label className="filter-rating">
        Min rating
        <select
          className="filter-select"
          value={value.minRating}
          onChange={(e) =>
            onChange({ ...value, minRating: Number(e.target.value) })
          }
        >
          <option value={0}>Any</option>
          <option value={3}>3★+</option>
          <option value={4}>4★+</option>
          <option value={4.5}>4.5★+</option>
        </select>
      </label>
    </div>
  );
}
