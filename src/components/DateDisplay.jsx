import { useEffect, useMemo, useState } from 'react'

function msUntilMidnight(date) {
    const next = new Date(date)
    next.setHours(24, 0, 0, 0)
    return next - date
}

export function DateDisplay() {
    const [now, setNow] = useState(() => new Date())

    useEffect(() => {
        const timer = setTimeout(() => setNow(new Date()), msUntilMidnight(now))
        return () => clearTimeout(timer)
    }, [now])

    const formatted = useMemo(() => [
        now.toLocaleDateString('ru-RU', { weekday: 'long' }),
        now.toLocaleDateString('ru-RU', { month: 'long' }),
        now.getDate(),
        now.getFullYear(),
    ].join(', '), [now])

    return (
        <div className='unBlock'>
            {formatted}
        </div>
    )
}
