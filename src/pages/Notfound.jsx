import { Link } from "react-router-dom";
import "./notfound.css";

const Notfound = () => {
  return (
    <div className="notfound-container">
      <h1 className="notfound-title">404</h1>
      <p className="notfound-text">
        Oops! The page you are looking for doesn't exist.
      </p>
      <Link to="/" className="notfound-button">
        Go Back Home
      </Link>
    </div>
  );
};

export default Notfound;
