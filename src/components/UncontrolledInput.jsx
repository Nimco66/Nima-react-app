import { useRef } from "react";

function UncontrolledInput() {
  const nameRef = useRef();

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Your name is: " + nameRef.current.value);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input type="text" ref={nameRef} /> {/* DOM stores value */}
      <button type="submit">Submit</button>
    </form>
  );
}

export default UncontrolledInput;
