import { useState } from "react";

export function Counter() {
    const [count, setCount] = useState(0)
    const [showSecret, setShowSecret] = useState(false)

    return(
        <div className="mb-6 pb-4 border-b border-gray-100">
            <p className="text-gray-600 mb-2">
                Vlera aktuale numeruesit: <span className="font-bold text-2xl text-blue-600 ml-2">
                    {count}
                </span>
            </p>

            <div className="flex gap-2">
                 <button onClick={()=> setCount(count+1)}
                 className="bg-emerald-600 text-white px-4 py-2 rounded-lg font-medium transition">
                    Shto +
                 </button>

                 <button onClick={()=> setCount(count-1)}
                 className="bg-rose-600 text-white px-4 py-2 rounded-lg font-medium transition">
                    Hiq -
                 </button>

                 <button onClick={()=> setCount(0)}
                 className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium transition">
                    Reset
                 </button>

            </div>

            <button onClick={()=> setShowSecret(!showSecret)}
                className="bg-indigo-700 text-white px-4 py-2 rounded-lg font-medium text-sm transition mb-3">
                    {showSecret ? 'Fshih mesazhin sekret' : 'Shfaq mesazhin sekret'}
                </button>

                {showSecret && (
                    <div
                    className="p-3 bg-indigo-50 border border-indigo-100 rounded-lg text-indigo-700 text-sm">
                    Ky eshte mesazhi i kontrolluar nga `useState` (`showSecret` state variable)
                </div>)}
        </div>
    )
}
