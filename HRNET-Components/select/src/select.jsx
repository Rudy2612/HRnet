import PropTypes from "prop-types"
import './select.css'
import { useState } from "react"

export default function Select({ label, id, value = "", onChange, options, fullWidth = false }) {

    let [isOpen, setOpen] = useState(false);

    const handleSelect = (value) => {
        onChange(id, value);
        setOpen(!isOpen);
    }

    const selectedOption = options.find((e) => e.value === value);

    return (
        <div className="select-wrap">
            <label htmlFor={id}>{label}</label>

            <div className={`select ${fullWidth && "select-full"}`} id={id} value={value} onClick={() => setOpen(!isOpen)}>
                <span>{selectedOption ? selectedOption.label : ""}</span>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
                    <path d="M233.4 406.6c12.5 12.5 32.8 12.5 45.3 0l192-192c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L256 338.7 86.6 169.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l192 192z" />
                </svg>
            </div>

            {isOpen && <div className="select-dropdown">
                {options.map((e) => {
                    return <div key={e.value} className="select-option" onClick={() => handleSelect(e.value)}>{e.label}</div>
                })}
            </div>}
        </div>
    )
}

Select.propTypes = {
    id: PropTypes.string,
    label: PropTypes.string,
    onChange: PropTypes.func,
    options: PropTypes.shape({
        map: PropTypes.func
    }),
    value: PropTypes.string
}
