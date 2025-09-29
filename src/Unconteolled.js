import { useRef } from "react";

export default function Uncontrolled() {
  const nameRef = useRef();

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Submitted name:", nameRef.current.value);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input type="text" ref={nameRef} /> {/* No React state here */}
      <button type="submit">Submit</button>
    </form>
  );
}
