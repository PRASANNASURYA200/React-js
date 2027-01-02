import { useState } from "react";

const App = () => {
  const [name, setName] = useState("Prasanna");

  let count = 0;

  const onClick = () => {
    setName("Puppi");
  };

  return (
    <div>
      <p>{name}</p>

      <button onClick={() => console.log(count++)}>+</button>

      <button onClick={onClick}>Change Name</button>

      <button onClick={() => console.log(count--)}>-</button>
    </div>
  );
};

export default App;
