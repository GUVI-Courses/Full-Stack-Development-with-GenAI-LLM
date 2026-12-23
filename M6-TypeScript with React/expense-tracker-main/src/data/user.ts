import type { User } from "../types/user"

export const currentUser: User = {
    name: "Jhon Doe",
    email: "jhon@example.com",
    address: {
        city: "Mumbai",
        state: "Maharastra",
        country: "India"
    },
    premium: true
}

export const getGreeting = (
    name: string,
    city?: string
) => {
    if(city){
        return `Welcome ${name} form ${city}`
    }

    return ` Welcome ${name}`
}

export const getUserLocation = () => {
    return `${currentUser.address.city}, ${currentUser.address.state}`
}