import { useState } from 'react';

function App() {
  const [count, setCount] = useState(0);
  const [message, setMessage] = useState('Welcome!');

  const handleClick = () => {
    setCount(count + 1);
    setMessage(`You clicked ${count + 1} time${count + 1 === 1 ? '' : 's'}!`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-2xl p-8 max-w-md w-full">
        <h1 className="text-4xl font-bold text-gray-800 mb-4 text-center">
          Hello World! 🎉
        </h1>

        <p className="text-gray-600 text-center mb-6">
          This is StormFlow - deployed successfully on Vercel!
        </p>

        <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-6 mb-6">
          <p className="text-2xl font-semibold text-blue-800 text-center mb-2">
            {message}
          </p>
          <p className="text-6xl font-bold text-blue-600 text-center">
            {count}
          </p>
        </div>

        <button
          onClick={handleClick}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition-colors duration-200 transform hover:scale-105"
        >
          Click Me!
        </button>

        <div className="mt-6 pt-6 border-t border-gray-200">
          <p className="text-sm text-gray-500 text-center">
            ✅ React is working<br />
            ✅ Tailwind CSS is working<br />
            ✅ Vercel deployment is working<br />
            ✅ You've got this! 💪
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;
