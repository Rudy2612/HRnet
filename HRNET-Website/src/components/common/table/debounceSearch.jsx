import { useState, useRef } from 'react'
import Input from '../input/input'
import PropTypes from "prop-types"

export default function DebounceSearch({ value, onChange }) {
    const [search, setSearch] = useState(value)
    const debounceRef = useRef(null)

    const handleChange = (id, value) => {
        setSearch(value)

        if (debounceRef.current)
            clearTimeout(debounceRef.current)

        debounceRef.current = setTimeout(() => {
            onChange(value)
        }, 400)
    }

    return (
        <Input value={search} onChange={handleChange} />
    )
}

DebounceSearch.propTypes = {
    value: PropTypes.string,
    onChange: PropTypes.func,
}
