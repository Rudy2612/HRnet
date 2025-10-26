import PropTypes from 'prop-types';
import './button.css'

export default function Button({ text = "", onClick }) {
    return (
        <button className="btn" onClick={onClick}>{text}</button>
    )
}

Button.propTypes = {
    text: PropTypes.string,
    onClick: PropTypes.func
};
