interface ErrorMessageProps{
    message: string;
}

export function ErrorMessage({ message }: ErrorMessageProps) {
    return (
        <div className="p-6 bg-red-50 border border-red-200 rounded-2xl flex items-center gap-4 text-red-700">
            <span className="text-2xl">!!!</span>
            <div>
                <h4 className="font-bold text-sm">Не вдалося завантажити дані</h4>
                <p className="text-xs text-red-600 mt-0.5">{message}</p>
            </div>
        </div>
    );
}