"use client";

import { useEffect, useRef, useState } from "react";

export default function ChatPage() {
  const [messages, setMessages] = useState([]);
  const [currentmessage, setCurrentMessage] = useState("");
  const [socket, setSocket] = useState(null);
  const clientID = useRef(crypto.randomUUID());

  useEffect(() => {
    const ws = new WebSocket("ws://localhost:8080");
    setSocket(ws);

    ws.onmessage = (event) => {
      // console.log("FROM SERVER:", event.data);

      const msg = JSON.parse(event.data);
      setMessages((prev) => [...prev, msg]);
    };

    return () => ws.close();
  }, []);

  const sendMessage = () => {
    if (socket && currentmessage.trim() !== "") {
      const msgObj = {
        text: currentmessage,
        senderId: clientID.current,
      };

      socket.send(JSON.stringify(msgObj));
      setCurrentMessage("");
    }
  };

  return (
    <div>
      <h2>Real time chat</h2>

      <div>
        <p>Total messages: {messages.length}</p>

        {messages.map((msg, index) => (
          <div
            key={index}
            style={{
              textAlign:
                msg.senderId === clientID.current ? "right" : "left",
              margin: "8px 0",
              color:
                msg.senderId === clientID.current ? "green" : "black",
            }}
          >
            {msg.text}
          </div>
        ))}
      </div>

      <input
        value={currentmessage}
        onChange={(e) => setCurrentMessage(e.target.value)}
      />
      <button onClick={sendMessage}>Send</button>
    </div>
  );
}
