import { useEffect, useState } from "react";
import { Card, Row, Col } from "antd";

function FetchApi() {

  const [products, setProducts] = useState([]);

  useEffect(() => {

    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data));

  }, []);

  return (

    <div style={{ padding: 20 }}>

      <Row gutter={[16, 16]}>

        {products.map((item) => (

          <Col xs={24} sm={12} md={8} lg={6} key={item.id}>

            <Card
              hoverable
              cover={
                <img
                  src={item.image}
                  style={{
                    height: 200,
                    objectFit: "contain",
                    padding: 20,
                  }}
                />
              }
            >
              <h3>{item.title}</h3>

              <p>${item.price}</p>

            </Card>

          </Col>

        ))}

      </Row>

    </div>

  );

}

export default FetchApi;