function Contact() {
  return (
    <section id="contact" className="section">
      <h2>Contact Information</h2>
      <p>Email: sourajasadhukhan@gmail.com | Phone: +91 9123899329</p>
      <form className="contact-form" onSubmit={(e) => { e.preventDefault(); alert("Message Sent!"); }}>
        <input type="text" placeholder="Your Name" required />
        <input type="email" placeholder="Your Email" required />
        <textarea rows="4" placeholder="Your Message" required></textarea>
        <button type="submit">Send Message</button>
      </form>
    </section>
  );
}
export default Contact;