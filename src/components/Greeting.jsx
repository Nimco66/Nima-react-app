// src/components/Greeting.jsx

export default function Greeting(props) {
  return (
    <div style={{backgroundColor: "blue", color: "white"}}>
      <h2>
        Hello, {props.name}! {props.surname}!
      </h2>
    </div>
  );
}

