import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectLabel,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select'

const items = [
    { label: "Метрические C°", value: "metric" },
    { label: "Имперские F°", value: "imperial" },
]

export function UnitSelect({ value, onValueChange }) {
    return (
        <Select items={items} value={value} onValueChange={(next) => next && onValueChange(next)}>
            <SelectTrigger className="w-48">
                <SelectValue />
            </SelectTrigger>
            <SelectContent>
                <SelectGroup>
                    <SelectLabel>Единицы измерения</SelectLabel>
                    {items.map((item) => (
                        <SelectItem key={item.value} value={item.value}>
                            {item.label}
                        </SelectItem>
                    ))}
                </SelectGroup>
            </SelectContent>
        </Select>
    )
}
