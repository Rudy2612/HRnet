import PropTypes from "prop-types"
import './dateInput.css'
import { forwardRef } from "react";

import DatePicker from "react-datepicker"
import "react-datepicker/dist/react-datepicker.css";


export default function DateInput({ label, value = "", onChange }) {

    const ExampleCustomInput = forwardRef(
        ({ value, onClick, className }, ref) => (
            <div className={className} onClick={onClick} ref={ref} >
                {value}
            </div>
        ),
    )

    return (
        <div className="form-input" >
            <label>{label}</label>
            <DatePicker
                selected={value}
                onChange={onChange}
                dateFormat="dd/MM/yyyy"
                customInput={<ExampleCustomInput className="date-input" />}
                showYearDropdown
                showMonthDropdown
                dropdownMode="select"
            />
        </div>
    )
}

DateInput.propTypes = {
    label: PropTypes.string,
    value: PropTypes.string,
    onChange: PropTypes.func
}
