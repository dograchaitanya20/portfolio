import "./styles/Contact.css";

const Contact = () => {
  return (
    <div className="contact-section section-container" id="contact">
      <div className="contact-container">
        <h3>Contact</h3>
        <p className="contact-email">Email: <a href="mailto:dograchaitanya3@mail.com">dograchaitanya3@mail.com</a></p>
        <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
          <label>
            Name
            <input type="text" name="name" placeholder="Your Name" required />
          </label>
          <label>
            Email
            <input type="email" name="email" placeholder="Your Email" required />
          </label>
          <label>
            Message
            <textarea name="message" placeholder="Write your message..." rows={5} required />
          </label>
          <button type="submit">Send Message</button>
        </form>
      </div>
    </div>
  );
};

export default Contact;
