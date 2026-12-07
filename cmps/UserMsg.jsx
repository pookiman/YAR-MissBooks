import { eventBusService } from '../services/event-bus.service.js'

const { useState, useEffect, useRef } = React

export function UserMsg() {
    const [msg, setMsg] = useState(null)
    const timeoutIdRef = useRef(null)

    useEffect(() => {
        const unsubscribe = eventBusService.on('show-user-msg', msg => {
            setMsg(msg)
            // A new message restarts the 3 seconds countdown
            clearTimeout(timeoutIdRef.current)
            timeoutIdRef.current = setTimeout(closeMsg, 3000)
        })

        return () => {
            unsubscribe()
            clearTimeout(timeoutIdRef.current)
        }
    }, [])

    function closeMsg() {
        setMsg(null)
    }

    if (!msg) return null
    return (
        <section className={`user-msg ${msg.type} animate__animated animate__fadeInUp`}>
            {msg.txt}
            <button onClick={closeMsg}>x</button>
        </section>
    )
}
