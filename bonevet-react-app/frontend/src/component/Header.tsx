type HeaderProps = { title: string; subtitle: string }

export function Header({ title, subtitle }: HeaderProps) {
    return(

        <header className="bg-blue-600 text-white p-6 shadow-md rounded-b-2xl mb-6">
            <div className="max-w-4xl mx-auto flex justify-between items-center">
            <div>
                <h1 className="text-2xl font-extrabold">{title}</h1>
                <p className="text-blue-100 text-sm mt-1">{subtitle}</p>
            </div>
            <span className="bg-blue-700 text-xs px-3 py-1 rounded-full font-medium border border-blue-400">
            Bonevet prishtina
            </span>
            </div>
        
        </header>
)
}