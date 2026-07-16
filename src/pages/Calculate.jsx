import { InputNumber, Button } from "antd";

function Calculate({
  original,
  setOriginal,
  discount,
  setDiscount,
  result,
  setResult,
}) {

  const calculate = () => {

    const answer =
      original * (1 - discount / 100);

    setResult(answer.toFixed(2));

  };

  return (
    <div style={{ padding: 30 }}>

      <h1>Calculate Price After Discount</h1>

      <h3>Original Price</h3>

      <InputNumber
        style={{ width: 250 }}
        value={original}
        onChange={(value) => setOriginal(value)}
      />

      <br /><br />

      <h3>Discount Percentage</h3>

      <InputNumber
        style={{ width: 250 }}
        value={discount}
        onChange={(value) => setDiscount(value)}
      />

      <br /><br />

      <Button type="primary" onClick={calculate}>
        Calculate
      </Button>

      <h2>
        Price After Discount : {result} $
      </h2>

    </div>
  );
}

export default Calculate;