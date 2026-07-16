import { BlockMath } from "react-katex";
import "katex/dist/katex.min.css";

function Home() {
  return (
    <div style={{ padding: 30 }}>

      <h1>การคำนวณราคาหลังจากหักส่วนลด</h1>

      <h2>สูตรมีดังนี้</h2>

      <BlockMath
        math={
          "Price = Original \\times \\left(1-\\frac{Discount}{100}\\right)"
        }
      />

    </div>
  );
}

export default Home;