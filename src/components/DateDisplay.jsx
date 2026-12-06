// import { useEffect, useMemo, useState } from 'react'

export function DateDisplay() {
    const date = new Date()

    const formatted = [
        date.toLocaleDateString('ru-RU', { weekday: 'long' }),
        date.getDate(),
        date.toLocaleDateString('ru-RU', { month: 'long' }),
        date.getFullYear(),
    ]

    return (
        <div className='unBlock'>
            {formatted.join(', ')}
        </div>
    )
}
