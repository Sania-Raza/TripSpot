import "./ContactFormStyles.css";
function ContactForm(){
    return (
      <div className="form-container">
        <h1>Send a message to Us!</h1>
        <form>
          <input placeholder="Your Name" />
          <input placeholder="Your Email" />
          <input placeholder="Subject" />
          <textarea placeholder="Your Message" rows="4"></textarea>
          <button>Send Message</button>
        </form>
      </div>
    );
}
export default ContactForm