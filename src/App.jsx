import { useState } from "react";

const App = () => {
  const [color, setColor] = useState("blue");

  function changeColor(color) {
    setColor(color);
  }

  return (
    <div
      className="h-screen flex items-center justify-center"
      style={{ backgroundColor: color }}
    >
      {/* Form */}
      <div className="w-full max-w-xs bg-blue-100 shadow-md rounded-xl px-8 pt-6 pb-8">
        <div className="mb-4">
          <label
            className="block text-yellow-900 text-sm font-bold mb-2"
            htmlFor="username"
          >
            Username
          </label>
          <input
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            id="username"
            type="text"
            placeholder="Username"
          />
        </div>
        <div className="mb-6">
          <label
            className="block text-yellow-900 text-sm font-bold mb-2"
            htmlFor="password"
          >
            Password
          </label>
          <input
            className="shadow appearance-none border border-red-500 rounded w-full py-2 px-3 text-gray-700 mb-3 leading-tight focus:outline-none focus:shadow-outline"
            id="password"
            type="password"
            placeholder="******************"
          />
          <p className="text-red-500 text-xs italic">
            Please choose a password.
          </p>
        </div>
      </div>

      {/* Fixed Button Bar */}
      <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 bg-white shadow-lg rounded-full px-6 py-3 flex space-x-4 backdrop-blur-md bg-opacity-80">
        <button
          onClick={() => setColor("red")}
          className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-5 rounded-full shadow-md transition transform hover:scale-105"
        >
          RED
        </button>
        <button
          onClick={() => changeColor("gray")}
          className="bg-gray-600 hover:bg-gray-700 text-white font-bold py-2 px-5 rounded-full shadow-md transition transform hover:scale-105"
        >
          GRAY
        </button>
        <button
          onClick={() => changeColor("blue")}
          className="bg-blue-400 hover:bg-blue-700 text-white font-bold py-2 px-5 rounded-full shadow-md transition transform hover:scale-105"
        >
          WHITE
        </button>
      </div>
    </div>
  );
};

export default App;
