import { Link } from "react-router-dom";

const NotFound = () => (
  <div className="section min-h-[70vh]">
    <h1 className="section-title">This dish is not on the menu</h1>
    <p className="section-lead">
      The page does not exist, or it has moved. The projects are on the home
      page.
    </p>
    <Link to="/" className="btn btn-primary">
      Back to home
    </Link>
  </div>
);

export default NotFound;
