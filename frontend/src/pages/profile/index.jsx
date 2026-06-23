import { useState } from "react";
import { useNavigate } from "react-router-dom";

import useInfo from "../../hooks/useInfo"
import defaultUser from '../../assets/images/defaultUser.jpg';
import { toast } from "sonner";
import { profile_update } from "../../utils/constants";
const Profile = () => {
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const { info, setInfo } = useInfo();
    const navigate = useNavigate();

    const handleUpdate = async () => {
        try {
            const res = await fetch(`${profile_update}`, {
                method: 'PATCH',
                headers: {
                    'Content-Type': "application/json",
                },
                credentials: "include",
                body: JSON.stringify({ firstName: firstName, lastName: lastName }),
            });
            const result = await res.json();
            if (!result.success) {
                return toast.error(result.message);
            }
            toast.success(result.message);
            navigate('/chat');
        } catch (error) {
            toast.error("Something Went Wrong");
        }
    }
    return (
        <div className="w-full flex justify-center items-center h-[100vh]">
            <div className="grid grid-cols-1 sm:grid-cols-2">
                <div className="h-full w-full flex justify-center items-center">
                    <img src={defaultUser} alt="User" width={"200px"} height={"200px"} />
                </div>
                <div className="flex flex-col gap-3 justify-center items-center">
                    <div className="flex flex-row gap-2 justify-center items-center">
                        <label htmlFor="email" className="pl-10">Email:</label>
                        <input
                            type="text"
                            disabled
                            defaultValue={info.email}
                            id="email"
                            name="email"
                            className="border border-slate-600 p-2 text-sm w-[250px] rounded-md"
                        />
                    </div>
                    <div className="flex flex-row gap-2 justify-center items-center">
                        <label htmlFor="firstName">First Name:</label>
                        <input
                            type="text"
                            id="firstName"
                            defaultValue={info.firstName}
                            value={firstName}
                            onChange={(e) => setFirstName(e.target.value)}
                            className="border border-slate-600 p-2 w-[250px] text-sm rounded-md"
                        />
                    </div>
                    <div className="flex flex-row gap-2 justify-center items-center">
                        <label htmlFor="lastName">Last Name:</label>
                        <input type="text"
                            defaultValue={info.lastName}
                            id="lastName"
                            value={lastName}
                            onChange={e => setLastName(e.target.value)}
                            className="border border-slate-600 p-2 text-sm w-[250px] rounded-md"
                        />
                    </div>
                </div>
                <button
                    onClick={handleUpdate}
                    className="p-2 rounded-lg bg-blue-500 hover:bg-blue-600 active:bg-blue-300 cursor-pointer active:scale-95 transition-all duration-120 mt-5 text-white font-semibold">
                    Update
                </button>
            </div>
        </div>
    )
}

export default Profile