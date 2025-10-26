import PropTypes from 'prop-types'
import './fieldset.css'

export default function Fieldset({ legend, children }) {
    return (
        <fieldset className='fieldset'>
            <legend>{legend}</legend>
            {children}
        </fieldset>
    )
}

Fieldset.propTypes = {
    legend: PropTypes.string,
    children: PropTypes.node
}
