import { useEffect, useRef, useState, useCallback } from 'react'

export function TaskFilter({ filterBy, onChange, onClear }) {

    const [txtDraft, setTxtDraft] = useState(filterBy.txt || '')
    const debounceRef = useRef()

    useEffect(() => { setTxtDraft(filterBy.txt || '') }, [filterBy.txt])


    const handleTxtChange = (e) => {
        const val = e.target.value
        setTxtDraft(val)
        clearTimeout(debounceRef.current)
        debounceRef.current = setTimeout(() => onChange({ txt: val }), 20)
    }

    const handleStatusChange = (e) => onChange({ status: e.target.value })

    return (
        <div style={{ display: 'flex', gap: 8, margin: '12px 0' }}>
            <input
                name="txt"
                value={filterBy.txt}
                onChange={handleTxtChange}
                placeholder="Search…"
                style={{ flex: 1 }}
            />
            <select
                name="status"
                value={filterBy.status}
                onChange={handleStatusChange}
            >
                <option value="">All</option>
                <option value="pending">Pending</option>
                <option value="in-progress">In-progress</option>
                <option value="done">Done</option>
            </select>
            <button
                type="button"
                onClick={onClear}
                disabled={!txtDraft && !filterBy.status}
                aria-disabled={!txtDraft && !filterBy.status}
            >
                Clear
            </button>
        </div>
    )
}