const BASE_URL = 'https://jsonplaceholder.typicode.com/'

export const fetchUsers = async () => {
    const response = await fetch('${BASE_URL}/users')

    if (!response.ok) {
        throw new Error("Deshtoj ngarkimi i the dhenave nga API")
    }
    
    return await response.json();
}
