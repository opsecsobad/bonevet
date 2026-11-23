type StudentCardProps = { name?: string; course?: string; city?: string; avatarBg?: string }

export function StudentCard({ name = "Student", course = "React", city = "Prishtina", avatarBg = "bg-blue-500" }: StudentCardProps){

    return(
        <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm hover:shadow-md transition duration-300 flex items-center gap-4">

            <div className={`w-12 h-12 ${avatarBg} text-white font-bold rounded-full flex items-center justify-center text-lg`}>
                {name.charAt(0)}
            </div>

            <div className="flex-1">
                <h3 className="text-lg font-semibold text-gray-800">{name}</h3>
                <p className="text-sm text-gray-500">Kursi: <span className="font-medium text-blue-600">{course}</span></p>
                <span className="inline-block bg-gray-100 text-gray-700 text-xs px-2.5 py-0.5 rounded-md mt-1.5 font-medium">{city}</span>
            </div>


        </div>
    )
}

