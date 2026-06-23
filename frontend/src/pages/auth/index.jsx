import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "../../components/ui/button";
import { toast } from 'sonner';
import { useNavigate } from "react-router-dom";

import { auth_signIn, auth_signUp } from "../../utils/constants";

const Auth = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const navigate = useNavigate();

    const validateSignIn = () => {
        if (email.length == 0 || !email) {
            toast.error("Kindly Provide Email");
            return false;
        }
        if (password.length == 0 || !password) {
            toast.error("Kindly Provide Password");
            return false;
        }

        return true;
    }

    const validateSignUp = () => {
        if (email.length == 0 || !email) {
            toast.error("Kindly Provide Email");
            return false;
        }
        if (password.length == 0 || !password) {
            toast.error("Kindly Provide Password");
            return false;
        }
        if (password != confirmPassword) {
            toast.error("Password and ConfirmPassword Must be Same");
            return false;
        }
        return true;
    }

    const handleButton = async (action) => {
        if (action == 'signIn') {

            try {
                const check = validateSignIn()
                if (!check) {
                    return null;
                }
                const res = await fetch(`${auth_signIn}`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': "application/json",
                    },
                    credentials: "include",
                    body: JSON.stringify({
                        email: email,
                        password: password,
                    })
                });
                const result = await res.json();
                if (!result.success) {
                    return toast.error(result.message);
                }
                toast.success(result.message);
                if (!result.profileSetup) {
                    return navigate('/profile');
                } else {
                    return navigate('/chat');
                }
            } catch (error) {
                toast.error("Something Went Wrong");
            }

        } else {
            try {
                const check = validateSignUp()
                if (!check) {
                    return null;
                }
                const res = await fetch(`${auth_signUp}`, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    credentials: "include",
                    body: JSON.stringify({
                        email: email,
                        password: password,
                    })
                });
                const result = await res.json();
                if (!result.success) {
                    return toast.error(result.message);
                };
                toast.success(result.message);
                toast.success("Now Try to Sign In");
                setEmail("");
                setPassword("");
                setConfirmPassword("");
            } catch (error) {
                toast.error("Something Went Wrong");
            }
        }
    }
    return (
        <div className="w-[100vw] h-[100vh] flex flex-col justify-center items-center">
            <div className="flex flex-col justify-center items-center ">
                <h1 className="font-semibold text-3xl justify-center items-center">Wellcome ✌</h1>
                <p className="text-lg justify-center items-center">Fill in the following details to get started with best Chat App</p>
            </div>
            <div>
                <Tabs defaultValue="signIn" className="mt-10">
                    <TabsList className="w-[300px] hover:border-b-purple-500">
                        <TabsTrigger value="signIn" className="cursor-pointer">Sign In</TabsTrigger>
                        <TabsTrigger value="signUp" className="cursor-pointer">Sign Up</TabsTrigger>
                    </TabsList>
                    <TabsContent value="signIn"
                        className="flex flex-col gap-5 mt-5"
                    >
                        <input
                            type="text"
                            placeholder="Email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="p-3 border border-black rounded-md"
                        />
                        <input
                            type="password"
                            placeholder="Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="p-3 border border-black rounded-md"
                        />
                        <Button onClick={() => handleButton("signIn")}>Sign In</Button>
                    </TabsContent>
                    <TabsContent value="signUp"
                        className="flex flex-col gap-5 mt-5"
                    >
                        <input
                            type="text"
                            placeholder="Email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="p-3 border border-black rounded-md"
                        />
                        <input
                            type="password"
                            placeholder="Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="p-3 border border-black rounded-md"
                        />
                        <input
                            type="password"
                            placeholder="Confirm Password"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            className="p-3 border border-black rounded-md"
                        />
                        <Button onClick={() => handleButton("signUp")}>Sign Up</Button>
                    </TabsContent>
                </Tabs>
            </div>
        </div>
    )
}

export default Auth