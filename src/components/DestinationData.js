import { Component } from "react";
// import Mountain1 from "../assets/contact.jpg";
// import Mountain2 from "../assets/4.avif";
// import Mountain3 from "../assets/5.avif";
// import Mountain4 from "../assets/2.jfif";
import "./DestinationStyles.css";
class DestinationData extends Component{
   render(){
    return(
        <div className={this.props.className}>
          <div className="des-text">
            <h2>{this.props.heading}</h2>
            <p>
              {this.props.text}
            </p>
          </div>
          <div className="image">
            <img alt="img" src={this.props.img} />
            <img alt="img" src={this.props.img2}/>
          </div>
        </div>
    )
   }
}
export default  DestinationData