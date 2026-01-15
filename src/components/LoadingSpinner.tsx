type LoadingSpinnerProps = {
    message?: string
}

export default function LoadingSpinner({ message = "Loading..." }: LoadingSpinnerProps) {
    return (
        <div className="min-h-screen bg-zinc-950 flex items-center justify-center">
            <div className="text-center">
                <div className="inline-block w-16 h-16 border-4 border-zinc-700 border-t-indigo-500 rounded-full animate-spin mb-4"></div>
                <p className="text-zinc-400 text-lg">{message}</p>
            </div>
        </div>
    )
}