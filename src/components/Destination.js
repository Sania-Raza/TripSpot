import Mountain1 from "../assets/contact.jpg";
import Mountain2 from "../assets/4.avif";
import Mountain3 from "../assets/5.avif";
import Mountain4 from "../assets/2.jfif";
import DestinationData from "./DestinationData";
import "./DestinationStyles.css";



const Destination = () =>{
    return (
      <div className="destination">
        <h1>Popular Destinations</h1>
        <p>Tour give you the opportunity to see a lot, within a time frame.</p>
        <DestinationData
          className="first-des"
          heading="Taal Volcano, Batangas"
          text="The best elevated, panoramic views are found in the nearby city of
              Tagaytay (such as the Picnic Grove), offering a sweeping backdrop
              for photos.You can arrange a motorized boat (bangka) from the
              lakeshore towns of Talisay or San Nicolas to take a peaceful
              cruise across Taal Lake."
          img={Mountain1}
          img2={Mountain4}
        />

        <DestinationData
          className="first-des-reversed"
          heading="Mt. Daguldul, Batangas"
          text="Located in San Juan, Batangas, is a beginner-friendly coastal mountain standing at 672 MASL. It takes 2.5 to 5 hours to summit, offering scenic views of woodlands, rolling slopes, and the sea. Hikers frequently combine the trek with a relaxing side-trip to the nearby Laiya beaches"
          img={Mountain2}
          img2={Mountain3}
        />
      </div>
    );
}

export default Destination