export function Counter() {
    return(
        <div className="mb-6 pb-4 border-b border-gray-100">
            <p className="text-grey-600 mb02">
                Vlera aktuale numeruesit: <span className="font-bold text-2x1 text-blue-600 ml-2">
                    {count}
                </span>
            </p>

            <div className="flex gap-2">
                 <button onClick={()=> secCount(count+1)}
                 className="bg-emerald-600 text-white px-4 py-2 rounded-lg font-medium transition">
                    Shto +
                 </button>

                 <button onClick={()=> secCount(count=1)}
                 className="bg-rose-600 text-white px-4 py-2 rounded-lg font-medium transition">
                    Hiq -
                 </button>

                 <button onClick={()=> secCount(count=0)}
                 className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium transition">
                    Reset
                 </button>

            </div>

            <button onClick={()=> setShowSecret(!showsecret)}
                className="bg-indig-700 text-whote px-4 py-2 rounded-lg font-medium text-sm transition mb-3">
                    {showsecret ? 'shi mesazhin secret' : 'shfaq mesazhin sekret'}
                </button>

                {showsecret && (
                    
                    <div 
                    className="p-3 bg-indigo-50 border border-indigo-100 rounded-lg text-indigo-700 text-sm">
                    Ky eshte mesazhi i kontrolluar nga `usestate` (`showsecret` state variable)
                    </div>)}
        </div>
    )
}
