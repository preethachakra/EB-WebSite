import { create } from 'zustand'

interface AdminState {
    isAdmin: boolean;
    admin: {
        name: string | null;
        gmail: string | null;
    };
    loginAdmin: (data: { name: string; gmail: string }) => void;
    logoutAdmin: () => void;
}

const useAdmin = create<AdminState>((set) => ({
    isAdmin: true,
    admin: {
        name: null,
        gmail: null
    },
    loginAdmin: (data) => {
        set(() => ({
            isAdmin: true,
            admin: {
                name: data.name,
                gmail: data.gmail
            }
        }))
    },
    logoutAdmin: () => {
        set(() => ({
            isAdmin: false,
            admin: {
                name: null,
                gmail: null
            }
        }))
    }
}))

export default useAdmin