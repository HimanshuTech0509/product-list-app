const BASE_URL= "https://fakestoreapi.com/products";


export const apiClient={
get: async <T> (endpoint: string):Promise<T> =>{
    const response = await fetch (`${BASE_URL}${endpoint}`);

    if(!response.ok){
        throw new Error("error");
    }

    return response.json();
}

}