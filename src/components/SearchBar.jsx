import { useState } from 'react'
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

export function SearchBar({ onSearch, placeholder = "Введите локацию" }) {
    const [query, setQuery] = useState('')

    const submit = (event) => {
        event.preventDefault()
        const location = query.trim()
        if (!location) return
        onSearch(location)
    }

    return (
        <form className="flex gap-3 unBlock" onSubmit={submit}>
            <Input
                placeholder={placeholder}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
            />
            <Button type="submit">Поиск</Button>
        </form>
    )
}
