import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useInfo = create(
    persist(
        (set) => ({
            info: {
                _id: "",
                email: "",
                firstName: "",
                lastName: "",
                image: "",
                color: 0,
                profileSetup: false,
            },
            setInfo: (newInfo) => set((state) => ({ info: { ...state.info, ...newInfo } })),
        }))
)

export default useInfo;