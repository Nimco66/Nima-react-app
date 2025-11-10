import { useState } from "react";

function InputExample() {
  const [text, setText] = useState("");

  const handleInput = (event) => {
    setText(event.target.value);
  };

  return (
    <div className="p-4">
      <input
        type="text"
        placeholder="Type something..."
        onChange={handleInput}
        className="border p-2 rounded"
      />
      <p className="mt-2 text-gray-700">You typed: {text}</p>
    </div>
  );
}

export default InputExample;
