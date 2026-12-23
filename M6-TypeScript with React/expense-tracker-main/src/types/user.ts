export type Address = {
    city: string
    state: string
    country: string
}

export interface User extends PremiumUser {
    name: string
    email: string
    address: Address
    premium: boolean
}

export interface PremiumUser{
    premium: boolean
}