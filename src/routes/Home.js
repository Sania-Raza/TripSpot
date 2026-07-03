import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import HomeImg from "../assets/hero11.avif";
import Destination from "../components/Destination";
import Trip from "../components/Trip";
import Footer from "../components/Footer";
function Home() {
  return (
    <>
      <Navbar />
      <Hero
        cName="hero"
        heroImg={HomeImg}
        title="Your Journey Your Story"
        text="Choose Your Favourite Destination."
        buttonText="Travel Plan"
        url="/"
        btnClass="show"
      />
      <Destination/>
      <br/>
      <Trip/>
      <Footer />
    </>
  );
}
export default Home;
