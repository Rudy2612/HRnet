import PropTypes from "prop-types"
import './input.css'

export default function Input({ label, id, type = 'text', value = "", onChange }) {
    return (
        <div className="form-input">
            <label htmlFor={id}>{label}</label>
            <input id={id} type={type} value={value} onChange={(e) => onChange(id, e.target.value)} />
        </div>
    )
}

Input.propTypes = {
    label: PropTypes.string,
    setValue: PropTypes.func,
    value: PropTypes.string
}
