

export function TaskFilter({ filterBy, onChange, onClear }) {
  function handleChange(ev) {
    const { name, value } = ev.target
    onChange({ [name]: value })
  }

  return (
    <div style={{ display: 'flex', gap: 8, margin: '12px 0' }}>
      <input
        name="txt"
        value={filterBy.txt}
        onChange={handleChange}
        placeholder="Search…"
        style={{ flex: 1 }}
      />
      <select
        name="status"
        value={filterBy.status}
        onChange={handleChange}
      >
        <option value="">All</option>
        <option value="pending">Pending</option>
        <option value="in-progress">In-progress</option>
        <option value="done">Done</option>
      </select>
      <button type="button" onClick={onClear}>Clear</button>
    </div>
  )
}