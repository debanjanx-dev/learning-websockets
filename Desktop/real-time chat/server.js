import { WebSocketServer } from "ws";
import { randomUUID } from "crypto";
const wss = new WebSocketServer({
  port: 8080,
});

//when someone wants to connect
//socket --> user that is trying to send a message
wss.on("connection", (socket) => {
  console.log("Client is connected successfuly");
  //to understand who sent the message attache the messages with random uuid
  socket.id = randomUUID();

  //when i want to send the message usually recieved as nodejs buffer or number ,
  //  need to convert them to string (prev)
  //  now to understand which user has send what we would parse the msg object
  socket.on("message", (data) => {
    const msgObj = JSON.parse(data.toString()); // receive JSON {text, senderId}

    //add timestamp + re-send to others
    const finalMessage = JSON.stringify({
      text: msgObj.text,
      senderId: msgObj.senderId,
      timestamp: new Date().toISOString(),
    });

    //broadcast this message to all the connected client  except me
    wss.clients.forEach((client) => {
      if (client.readyState === 1) {
        client.send(finalMessage);
      }
    });
  });
  socket.on("close", () => {
    console.log("Connection is now closed");
  });
});
