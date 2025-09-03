import React, { useReducer } from "react";

// Khai báo reducer
function reducer(state: number, action: { type: string }) {
  switch (action.type) {
    case "increment":
      return state + 1;
    case "decrement":
      return state - 1;
    default:
      return state;
  }
}

export default function B7() {
  const [count, dispatch] = useReducer(reducer, 0); 

  return (
    <div>
      <h2>Bộ đếm: {count}</h2>
      <div>
        <button onClick={() => dispatch({ type: "increment" })}>
          Tăng
        </button>
         <button onClick={() => dispatch({ type: "decrement" })}>
          Giảm
        </button>
      </div>
    </div>
  );
}
