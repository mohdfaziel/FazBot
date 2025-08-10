import { useState } from "react";
import Avatar from "./components/Avatar";
import PersonalData from "./assets/Mohd Faziel (Resume).txt?raw";

function App() {
  const API_URL = import.meta.env.VITE_API;
  const [response, setResponse] = useState("");
  const [userInput, setUserInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const apiCall = async (inputText) => {
    if (!API_URL) {
      console.error("API URL is not configured.");
      setResponse(
        "Yikes! My battery went down 🔋. Let's talk later."
      );
      return;
    }
    const prompt = `
    ${PersonalData} 
    This is the User Question: ${inputText}`;

    setIsLoading(true);
    const payload = {
      contents: [
        {
          parts: [
            {
              text: prompt,
            },
          ],
        },
      ],
    };

    try {
      const data = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!data.ok) {
        throw new Error(`HTTP error! status: ${data.status}`);
      }

      const result = await data.json();
      setResponse(result.candidates[0].content.parts[0].text);
    } catch (error) {
      console.error("API Error:", error);
      const funnyReplies = [
        "Oops... my brain just went to sleep 😴. Let's try again in a bit.",
        "Uh-oh... I think my Wi-Fi ran away 🏃💨. Give me a sec.",
        "Hmm... something broke. Probably my coffee machine ☕.",
        "Yikes! My battery went down 🔋. Let's talk later.",
        "Hold on... my internet hamster fell off the wheel 🐹.",
      ];
      const randomFunny =
        funnyReplies[Math.floor(Math.random() * funnyReplies.length)];
      setResponse(randomFunny);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSendMessage = () => {
    if (userInput.trim()) {
      apiCall(userInput);
      setUserInput("");
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };
  return (
    <>
      <div className="relative w-full h-screen flex flex-col justify-center items-center font p-4">
        <div className="flex flex-col items-center mb-8">
          <h1 className="font-extrabold text-5xl text-[#ffae28] mt-4">
            Welcome to FazBot
          </h1>
          <Avatar />
        </div>

        <div className="w-full max-w-2xl flex flex-col space-y-4">
          <div className="flex items-center space-x-2 bg-white rounded-lg shadow-lg p-2">
            <input
              type="text"
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask FazBot anything..."
              className="flex-1 px-4 py-2 border-none outline-none text-gray-700 placeholder-gray-400"
              disabled={isLoading}
            />
            <button
              onClick={handleSendMessage}
              disabled={isLoading || !userInput.trim()}
              className="bg-[#ffae28] hover:bg-[#ff9f1a] disabled:bg-gray-300 disabled:cursor-not-allowed text-white p-2 rounded-lg transition-colors duration-200"
            >
              {isLoading ? (
                <div className="animate-spin w-5 h-5 border-2 border-white border-t-transparent rounded-full"></div>
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={2}
                  stroke="currentColor"
                  className="w-5 h-5"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5"
                  />
                </svg>
              )}
            </button>
          </div>

          {/* Response Area */}
          {response && (
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 max-h-80 overflow-y-auto shadow-inner">
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-[#ffae28] rounded-full flex items-center justify-center text-white font-bold text-sm">
                  FB
                </div>
                <div className="flex-1">
                  <p className="text-gray-800 leading-relaxed whitespace-pre-wrap">
                    {response}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default App;
