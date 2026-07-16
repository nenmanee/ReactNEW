import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { useState } from "react";
import { Menu } from "antd";

import Home from "./pages/Home";
import Calculate from "./pages/Calculate";
import FetchApi from "./pages/FetchApi";
import NotFound from "./pages/NotFound";

function App() {

  const [original, setOriginal] = useState(0);
  const [discount, setDiscount] = useState(0);
  const [result, setResult] = useState(0);

  return (
    <BrowserRouter>

      <Menu mode="horizontal">
        <Menu.Item key="1">
          <Link to="/">Home</Link>
        </Menu.Item>

        <Menu.Item key="2">
          <Link to="/calculate">Calculate</Link>
        </Menu.Item>

        <Menu.Item key="3">
          <Link to="/fetchapi">Fetch API</Link>
        </Menu.Item>
      </Menu>

      <Routes>

        <Route path="/"
          element={<Home />}
        />

        <Route
          path="/calculate"
          element={
            <Calculate
              original={original}
              setOriginal={setOriginal}
              discount={discount}
              setDiscount={setDiscount}
              result={result}
              setResult={setResult}
            />
          }
        />

        <Route path="/fetchapi" element={<FetchApi />} />

        <Route path="*" element={<NotFound />} />

      </Routes>

    </BrowserRouter>
  );
}

export default App;