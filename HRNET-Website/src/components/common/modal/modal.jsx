import PropTypes from 'prop-types'
import Close from '../../../assets/icons/close'
import './modal.css'

export default function Modal({ children, open, onDismiss, }) {
    if (!open) return null
    return (
        <>
            <div className='modal__body'>
                <div className='modal'>
                    <div className='modal__close' onClick={onDismiss}>
                        <Close />
                    </div>
                    {children}
                </div>
            </div>
        </>
    )
}

Modal.propTypes = {
    children: PropTypes.node,
    onDismiss: PropTypes.func,
    open: PropTypes.bool,
}
