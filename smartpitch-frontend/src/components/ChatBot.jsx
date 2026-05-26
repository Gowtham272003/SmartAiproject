import { useState } from "react";
import API from "../services/api";

function ChatBot() {

    const [message, setMessage] = useState("");

    const [response, setResponse] = useState("");

    const sendMessage = async () => {

        const res = await API.post("/chat", {
            userMessage: message
        });

        setResponse(res.data.botResponse);
    };

    return (

        <div className="card p-4 shadow">

            <h3>SmartPitch AI Chat</h3>

            <input
                type="text"
                className="form-control mt-3"
                placeholder="Type your message"
                onChange={(e) => setMessage(e.target.value)}
            />

            <button
                className="btn btn-primary mt-3"
                onClick={sendMessage}
            >
                Send
            </button>

            <div className="mt-4">

                <h5>Bot Response:</h5>

                <p>{response}</p>

            </div>

        </div>
    );
}

export default ChatBot;