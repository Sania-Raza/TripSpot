import "./NavbarStyles.css";
import { Link } from "react-router-dom";
import {Component} from "react";
import { MenuItems } from "./MenuItems";

class Navbar extends Component {
    state = { clicked: false};
    handledClick = () =>{
        this.setState({clicked: !this.state.clicked})
    }
    render(){
        return (
          <nav className="NavbarItems">
            <h1 className="navbar-logo">TripSpot</h1>
            <div className="menu-icon" onClick={this.handledClick}>
              <i
                className={this.state.clicked ? "fas fa-times" : "fas fa-bars"}
              ></i>
            </div>
            <ul className={this.state.clicked ? "nav-menu active" : "nav-menu"}>
              {MenuItems.map((item, index) => {
                return (
                  <li key={index}>
                    <Link className={item.cName} to={item.url}>
                      <i className={item.icon}></i> {item.title}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        );
    }
}
export default Navbar;