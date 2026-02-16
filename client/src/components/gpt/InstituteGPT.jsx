import { useState } from "react";
import axios from "axios";

const InstituteGPT = () => {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!question.trim()) return;

    const userMessage = { role: "user", text: question };
    setMessages(prev => [...prev, userMessage]);
    setLoading(true);

    try {
  const res = await axios.post("http://localhost:5001/api/gpt/ask", {
  question
});

console.log("FULL RESPONSE:", res);
console.log("DATA:", res.data);


      const botMessage = {
        role: "assistant",
        text: res.data.answer,
      };

      setMessages(prev => [...prev, botMessage]);

    } catch (error) {
      console.error(error);
    }

    setQuestion("");
    setLoading(false);
  };

  return (
    <div className="min-h-screen p-6 bg-gray-100">
      <h1 className="text-2xl font-bold mb-4">
        Institute GPT
      </h1>

      <div className="bg-white p-4 rounded shadow h-96 overflow-y-auto mb-4">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`mb-2 ${
              msg.role === "user"
                ? "text-right"
                : "text-left"
            }`}
          >
            <p className="inline-block bg-gray-200 p-2 rounded">
              {msg.text}
            </p>
          </div>
        ))}

        {loading && <p>Typing...</p>}
      </div>

      <div className="flex gap-2">
        <input
          type="text"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          className="flex-1 border p-2 rounded"
          placeholder="Ask something about institute..."
        />
        <button
          onClick={sendMessage}
          className="bg-blue-500 text-white px-4 rounded"
        >
          Send
        </button>
      </div>
    </div>
  );
};

export default InstituteGPT;
