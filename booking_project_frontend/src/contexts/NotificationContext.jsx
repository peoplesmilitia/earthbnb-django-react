import { createContext, useCallback, useEffect, useRef, useState } from 'react'

export const NotificationContext = createContext(null)

const ALERT_CLASS_MAP = {
  success: 'alert-success',
  error: 'alert-error',
  warning: 'alert-warning',
  info: 'alert-info',
}

export function NotificationProvider({ children }) {
  const [notification, setNotification] = useState({
    message: '',
    type: 'info',
    visible: false,
  })
  const timerRef = useRef(null)

  const hideNotification = useCallback(() => {
    setNotification((prev) => ({ ...prev, visible: false }))
  }, [])

  const showNotification = useCallback((message, type = 'info') => {
    if (timerRef.current) {
      clearTimeout(timerRef.current)
    }

    setNotification({
      message,
      type,
      visible: true,
    })

    timerRef.current = setTimeout(() => {
      setNotification((prev) => ({ ...prev, visible: false }))
      timerRef.current = null
    }, 3500)
  }, [])

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current)
      }
    }
  }, [])

  const alertClass = ALERT_CLASS_MAP[notification.type] || ALERT_CLASS_MAP.info

  return (
    <NotificationContext.Provider value={{ showNotification, hideNotification }}>
      {children}
      {notification.visible && (
        <div className="toast toast-top toast-end z-50">
          <div className={`alert ${alertClass} shadow-lg`} role="alert">
            <span>{notification.message}</span>
            <button
              type="button"
              onClick={hideNotification}
              className="btn btn-ghost btn-xs"
              aria-label="Close notification"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </NotificationContext.Provider>
  )
}