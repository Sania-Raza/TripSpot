import "./TripStyles.css";
import TripData from "./TripData";
import trip1 from "../assets/trip1.jfif";
import trip2 from "../assets/trip2.png";
import trip3 from "../assets/trip3.jpg";
function Trip(){
    return (
      <div className="trip">
        <h1>Recent Trips</h1>
        <p>You can discover unique destinations using Google Maps.</p>

        <div className="tripcard">
          <TripData
            image={trip1}
            heading="Indonesia"
            text="Indonesia is a spectacular archipelago of over 17,000 islands, famed for lush rainforests, pristine beaches, and active volcanoes. Visitors can explore ancient temples like Borobudur in Java, relax on tropical retreats in Bali, or dive the biodiverse waters of Raja Ampat."
          />
          <TripData
            image={trip2}
            heading="Malaysia"
            text="Malaysia offers a vibrant mix of bustling modern cities, ancient rainforests, and tropical island getaways. Key highlights include the Petronas Twin Towers in Kuala Lumpur, the vibrant street food in Penang, the beaches of Langkawi, and the diverse wildlife of Borneo."
          />
          <TripData
            image={trip3}
            heading="Switzerland"
            text="Switzerland offers a flawless mix of soaring alpine peaks, crystal-clear glacial lakes, and historic cities. For a perfect trip, focus on the Jungfrau Region for dramatic valleys, Zermatt for the iconic Matterhorn, and Lucerne as a scenic cultural hub."
          />
        </div>
      </div>
    );
}
export default Trip