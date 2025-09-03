import { useEffect, useState } from "react";

export default function B5() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCount((prev) => prev + 1);
    }, 1000);

    return () => {
      clearInterval(timer);
      console.log("Timer đã được dọn dẹp!");
    };
  }, []); 

  return (
    <div>
      <h2>Bộ đếm: {count}</h2>
    </div>
  );
}
