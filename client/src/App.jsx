import { useState } from 'react';
import axios from 'axios';

function App() {
  const [input, setInput] = useState('');
  const [chat, setChat] = useState([]);
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!input.trim() || loading) return;
    
    const newChat = [...chat, { role: 'user', content: input }];
    setChat(newChat);
    setInput('');
    setLoading(true);

    try {
      const res = await axios.post('http://localhost:5000/api/chat', { message: input });
      setChat([...newChat, { role: 'ai', content: res.data.reply }]);
    } catch (err) {
      console.error("Error connecting to server:", err);
      setChat([...newChat, { role: 'ai', content: "Sorry, I'm having trouble connecting to the health database. Please try again." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center p-4">
      <header className="w-full max-w-2xl mb-6">
        <h1 className="text-3xl font-bold text-blue-800">Health Assistant</h1>
        <p className="text-sm text-gray-500">Evidence-based health insights</p>

        <button 
  onClick={() => setChat([])}
  className="text-sm text-red-500 hover:underline mb-2"
>
  Clear Chat History
</button>

      </header>

      <div className="w-full max-w-2xl bg-white shadow-lg rounded-xl p-6 h-[500px] overflow-y-auto mb-4 border border-gray-200">
        {chat.map((msg, i) => (
          <div key={i} className={`mb-4 flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`px-4 py-2 rounded-2xl max-w-[80%] ${msg.role === 'user' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-800'}`}>
              {msg.content}
            </div>
          </div>
        ))}
        {loading && <div className="text-gray-400 text-sm italic">AI is thinking...</div>}
      </div>

      <div className="w-full max-w-2xl flex gap-2">
        <input 
          value={input} 
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
          className="flex-1 p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Ask a health-related question..."
        />
        <button 
          onClick={sendMessage}
          disabled={loading}
          className="bg-blue-700 text-white px-6 py-3 rounded-xl hover:bg-blue-800 transition font-semibold disabled:bg-blue-300"
        >
          {loading ? "..." : "Send"}
        </button>
      </div>
    </div>
  );
}

export default App;