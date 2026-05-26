import { useEffect, useState } from "react";
import API from "../services/api";

function ChatHistory() {

    const [chats, setChats] = useState([]);

    useEffect(() => {

        fetchChats();

    }, []);

    const fetchChats = async () => {

        const res = await API.get("/chat");

        setChats(res.data);
    };

    return (

        <div className="container mt-5">

            <h2>Chat History</h2>

            <div className="mt-4">

                {chats.map((chat) => (

                    <div className="card p-3 mb-3 shadow">

                        <h5>
                            User:
                        </h5>

                        <p>
                            {chat.userMessage}
                        </p>

                        <h5>
                            AI:
                        </h5>

                        <p>
                            {chat.botResponse}
                        </p>

                    </div>

                ))}

            </div>

        </div>
    );
}

export default ChatHistory;