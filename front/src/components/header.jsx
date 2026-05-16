import "./Header.css";
import { Link } from "react-router-dom";

function Header() {
  return (
    <header className="header">
      <nav className="navbar">

        <ul className="menu">

          <li>
            <Link to="/">მთავარი</Link>
          </li>

          <li className="dropdown">
            <span>დებულება ▾</span>

            <ul className="submenu">
              <li>
                <Link to="/mizani">მიზანი</Link>
              </li>

              <li>
                <Link to="/wesebi">წესები</Link>
              </li>

              <li>
                <Link to="/prizebi">პრიზები</Link>
              </li>
            </ul>
          </li>

          <li className="dropdown">
            <span>ტურები ▾</span>

            <ul className="submenu">
              <li>
                <Link to="/mimdinare-turebi">მიმდინარე ტურები</Link>
              </li>

              <li>
                <Link to="/gavlili-turebi">გავლილი ტურები</Link>
              </li>
            </ul>
          </li>

          <li>
            <Link to="/contact">კონტაქტი</Link>
          </li>

        </ul>

        <div className="right-side">

          <div className="logo">
            <Link to="/">MZIURI</Link>
          </div>

          <div className="dropdown">
            <span>პირადი კაბინეტი ▾</span>

            <ul className="submenu right-menu">

              <li>
                <Link to="/register">რეგისტრაცია</Link>
              </li>

              <li>
                <Link to="/login">ავტორიზაცია</Link>
              </li>

            </ul>
          </div>

        </div>

      </nav>
    </header>
  );
}

export default Header;