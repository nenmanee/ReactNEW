import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function NotFound() {

  const navigate = useNavigate();

  useEffect(() => {

    setTimeout(() => {
      navigate("/");
    }, 10000);

  }, []);

  return (

    <div style={{ padding: 50 }}>

      <h1>Page not found 404</h1>

      <h3>Redirect to Home in 10 seconds...</h3>

    </div>

  );

}

export default NotFound;