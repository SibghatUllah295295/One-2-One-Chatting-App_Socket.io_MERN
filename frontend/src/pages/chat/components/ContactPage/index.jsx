import { useEffect } from "react";
import { FaPlus } from "react-icons/fa";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { useNavigate } from 'react-router-dom';
import { useState } from "react";
import { IoSearchOutline } from "react-icons/io5";
import { toast } from 'sonner';
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";


import { auth_signOut, contact_search } from "../../../../utils/constants";
import defaultUser from '../../../../assets/images/defaultUser.jpg';
import useChat from "../../../../hooks/useChat";
import { specific_messages } from "../../../../utils/constants";
import useInfo from "../../../../hooks/useInfo";
import { front_messages } from "../../../../utils/constants";

const ContactPage = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [searchedUser, setSearchedUser] = useState("");
    const [contacts, setContacts] = useState([]);
    const [frontContacts, setFrontContacts] = useState([]);

    const { setSelectedChatType, setSelectedChatData, setSelectedChatId, setSelectedChatMessages } = useChat();
    const { info, setInfo } = useInfo();
    const navigate = useNavigate();

    const handleSearch = async (e) => {
        setSearchedUser(e.target.value);

        try {
            setContacts([]);
            const res = await fetch(`${contact_search}`, {
                method: 'PATCH',
                headers: {
                    'Content-Type': "application/json",
                },
                credentials: "include",
                body: JSON.stringify({
                    user: e.target.value,
                }),
            });

            const result = await res.json();
            console.log("result: ", result);
            if (!result.success) {
                return;
            }

            if (result.contacts.length > 0) {
                setContacts(result.contacts);
            }
        } catch (error) {
            toast.error("Something Went Wrong");
        }
    }

    const handleContact = async (contact) => {
        console.log('contact: ', contact);
        try {
            setSelectedChatType("contact");
            setSelectedChatData(`${contact?.firstName} ${contact?.lastName}`);
            setSelectedChatId(contact?._id);
            setIsOpen(false);
            setSearchedUser("");
            setContacts([]);

            const res = await fetch(`${specific_messages}`, {
                method: 'PATCH',
                headers: {
                    'Content-Type': "application/json",
                },
                body: JSON.stringify({
                    userId: info._id,
                    selectedId: contact?._id,
                }),
            });

            const result = await res.json();
            if (!result.success) {
                return toast.error(result.message);
            };
            console.log('result.messages: ', result.messages);
            setSelectedChatMessages(result.messages);
        } catch (error) {
            toast.error("Something Went Wrong");
        }

    }

    const handleFrontContact = async (contact) => {
        console.log('contact: ', contact);
        try {
            setSelectedChatType("contact");
            setSelectedChatData(`${contact?.contact?.firstName} ${contact?.contact?.lastName}`);
            setSelectedChatId(contact?.contact?._id);

            const res = await fetch(`${specific_messages}`, {
                method: 'PATCH',
                headers: {
                    'Content-Type': "application/json",
                },
                body: JSON.stringify({
                    userId: info._id,
                    selectedId: contact?.contact?._id,
                }),
            });

            const result = await res.json();
            if (!result.success) {
                return toast.error(result.message);
            };
            setSelectedChatMessages(result.messages);
        } catch (error) {
            toast.error("Something Went Wrong");
        }

    }

    const handleSignOut = async () => {
        try {
            const res = await fetch(`${auth_signOut}`, {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                },
                credentials: "include",
                body: JSON.stringify({
                    userId: info?._id,
                }),
            });
            const result = await res.json();

            if (!result.success) {
                return toast.error("Something Went Wrong");
            }
            toast.success(result.message);
            navigate('/auth');
            setInfo({});
            setSelectedChatData("");
            setSelectedChatId("");
            setSelectedChatMessages([]);
            setSelectedChatType("");
        } catch (error) {
            toast.error("Something Went Wrong");
        }
    }


    useEffect(() => {

        const fetchFrontContacts = async () => {

            try {
                const res = await fetch(`${front_messages}`, {
                    method: "PATCH",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({ userId: info?._id }),
                });

                const result = await res.json();
                if (!result.success) {
                    return toast.error(result?.message);
                }
                console.log('result: ', result);
                setFrontContacts(result?.contacts);

            } catch (error) {
                toast.error("Something Went Wrong");
            }

        }
        fetchFrontContacts();

    }, []);

    return (
        <>
            <div
                className='relative w-full sm:w-[40vw] lg:w-[30vw] xl:w-[30vw] 2xl:w-[20vw] bg-slate-600 text-white'
            >
                <h1 className='flex justify-center items-center p-4 font-semibold text-2xl'>
                    Chat App
                </h1>

                <div className='flex flex-col gap-1 mt-10'>
                    <div className='bg-slate-500 p-2 font-semibold text-lg flex flex-row justify-between items-center'>
                        <h2>
                            Direct Message
                        </h2>
                        <FaPlus
                            onClick={() => setIsOpen(true)}
                            className="cursor-pointer hover:text-slate-200 active:text-white active:scale-90" />
                    </div>
                    <ScrollArea className="h-[69vh] " >
                        <div>
                            {
                                frontContacts.map((contact, index) => {
                                    return (
                                        <div
                                            key={index}
                                            onClick={() => handleFrontContact(contact)}
                                            className="flex flex-row justify-start items-center gap-2 bg-slate-700 hover:bg-slate-600  border-b border-white cursor-pointer active:scale-95 ">
                                            <img src={defaultUser} alt="User Image"
                                                width="100px"
                                                height="100px"
                                                className="border border-none rounded-full p-5"
                                            />
                                            <p>
                                                {
                                                    contact?.contact?.firstName + contact?.contact?.lastName
                                                }
                                            </p>
                                        </div>
                                    )
                                })
                            }
                        </div>
                    </ScrollArea>
                    <div className="flex flex-row justify-start items-center bg-slate-800">
                        <img src={defaultUser} alt="User Image"
                            width="100px"
                            height="100px"
                            className="border border-none rounded-full p-5"
                        />
                        <span>{info?.firstName + "" + info?.lastName}</span>
                        <button
                            onClick={handleSignOut}
                            className="absolute right-10 bg-red-500 border border-transparent rounded-lg p-2 cursor-pointer hover:bg-red-400 active:scale-95 active:bg-red-500">
                            Log Out
                        </button>
                    </div>
                </div>
            </div>


            <Dialog open={isOpen} onOpenChange={setIsOpen}>
                <DialogContent className="bg-slate-500 border-none text-white">
                    <DialogHeader>
                        <DialogTitle>Please Search Contact</DialogTitle>
                    </DialogHeader>
                    <>
                        <div>
                            <div className="w-full border rounded-md flex flex-row gap-2 items-center">
                                <IoSearchOutline className="text-3xl font-semibold relative left-2" />
                                <input
                                    type="text"
                                    value={searchedUser}
                                    onChange={handleSearch}
                                    placeholder="Enter Username"
                                    className="p-3 w-[100%] outline-none"
                                />
                            </div>
                        </div>
                        {
                            searchedUser.length == 0 &&
                            <h2 className="text-center w-full text-3xl font-semibold">Hi! Search any user</h2>
                        }
                        {
                            contacts.length == 0 && searchedUser.length > 0 &&
                            <h2 className="text-center w-full text-xl font-semibold">No User Found with this name</h2>
                        }
                        {
                            contacts && contacts.length > 0 &&
                            <ScrollArea className="h-[300px]">
                                {
                                    contacts.map((contact, index) => {
                                        return (
                                            <div key={index}>
                                                <div
                                                    onClick={() => handleContact(contact)}
                                                    className="flex flex-row gap-2 items-center justify-start hover:bg-slate-300 cursor-pointer">
                                                    <img src={defaultUser} alt="User Image"
                                                        width="100px"
                                                        height="100px"
                                                        className="border border-none rounded-full p-5"
                                                    />
                                                    <h2>{contact.firstName} {contact.lastName}</h2>
                                                </div>
                                                <Separator className="my-2" />
                                            </div>
                                        )
                                    })
                                }
                            </ScrollArea>
                        }
                    </>
                </DialogContent>
            </Dialog >
        </>
    )
}

export default ContactPage