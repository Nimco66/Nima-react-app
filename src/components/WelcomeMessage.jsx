import { useState } from "react";

function WelcomeMessage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <div className="p-4">
      {isLoggedIn ? (
        <h2>Welcome back, Nimco! 🎉</h2>
      ) : (
        <h2>Please log in to continue.</h2>
      )}

      <button
        onClick={() => setIsLoggedIn(!isLoggedIn)}
        className="bg-blue-500 text-white px-3 py-1 rounded mt-2"
      >
        {isLoggedIn ? "Logout" : "Login"}
      </button>
    </div>
  );
}

export default WelcomeMessage;
