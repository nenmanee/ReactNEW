import { useEffect, useRef } from "react";
import katex from "katex";
import "katex/dist/katex.min.css";

function Home() {
  const formulaRef = useRef(null);

  useEffect(() => {
    katex.render(
      "Price = Original \\times \\left(1-\\frac{Discount}{100}\\right)",
      formulaRef.current
    );
  }, []);

  return (
    <div style={{ padding: 30 }}>
      <h1>การคำนวณราคาหลังจากหักส่วนลด</h1>

      <h2>สูตรมีดังนี้</h2>

      <div ref={formulaRef}></div>
    </div>
  );
}

export default Home;