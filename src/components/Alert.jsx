export function Alert({ children }) {
    return (
        <div
            role="alert"
            className={`rounded-lg border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive `}
        >
            {children}
        </div>
    )
}
