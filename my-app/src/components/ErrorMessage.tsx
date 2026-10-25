interface ErrorMessageProps {
    message: string;
}

export function ErrorMessage({ message }: ErrorMessageProps) {
    return (
        <div className="p-6 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 rounded-2xl flex items-center gap-4 text-red-700 dark:text-red-300">
            <span className="text-2xl font-bold"></span>
            <div>
                <h4 className="font-bold text-sm">Не вдалося завантажити дані</h4>
                <p className="text-xs text-red-600 dark:text-red-400 mt-0.5">{message}</p>
            </div>
        </div>
    );
}
