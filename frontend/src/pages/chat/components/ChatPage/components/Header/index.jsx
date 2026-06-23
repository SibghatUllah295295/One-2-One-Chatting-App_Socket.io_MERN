import { RxCross2 } from "react-icons/rx";

import useChat from '../../../../../../hooks/useChat';
import defaultUser from '../../../../../../assets/images/defaultUser.jpg';
const Header = () => {
    const chat = useChat();

    const handleClose = () => {
        chat.closeChat();
    }
    return (
        <div className='w-full h-[10vh] mt-5 flex flex-row justify-between items-center text-white'>
            <div className='flex flex-row '>
                <img src={defaultUser} alt="User Image"
                    width="100px"
                    height="100px"
                    className="border border-none rounded-full p-5"
                />
                <h2 className="flex justify-center items-center">{chat.selectedChatData}</h2>
            </div>
            <div>
                <RxCross2
                    onClick={handleClose}
                    className="text-white relative right-5 text-3xl font-semibold cursor-pointer hover:rotate-90 transition-all duration-150" />
            </div>
        </div>
    )
}

export default Header