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
    { label: "Выберите систему", value: null },
    { label: "Метрические C°", value: "metric" },
    { label: "Имперские F°", value: "imperial" },
]

export function UnitSelect({ onValueChange }) {
    return (
        <Select items={items} onValueChange={onValueChange}>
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
