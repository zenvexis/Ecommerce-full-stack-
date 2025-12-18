import { useEffect, useState } from 'react'

export default function Toast({ message, type, onClose }) {
    const [isExiting, setIsExiting] = useState(false)

    const handleClose = () => {
        setIsExiting(true)
        setTimeout(onClose, 300) // Wait for animation
    }

    const getStyles = () => {
        switch (type) {
            case 'success':
                return { bg: '#10b981', icon: '✓' }
            case 'error':
                return { bg: '#ef4444', icon: '✕' }
            default:
                return { bg: '#3b82f6', icon: 'ℹ' }
        }
    }

    const style = getStyles()

    return (
        <div
            className={`toast ${isExiting ? 'toast-exit' : 'toast-enter'}`}
            style={{
                backgroundColor: style.bg,
            }}
        >
            <span className="toast-icon">{style.icon}</span>
            <span className="toast-message">{message}</span>
            <button onClick={handleClose} className="toast-close">
                ×
            </button>
        </div>
    )
}
