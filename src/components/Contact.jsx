import { useState } from "react";

export default function Contact({ message, setMessage }) {
    const [status, setStatus] = useState("idle");

    const handleSubmit = async (e) => {
        e.preventDefault();
        const form = e.currentTarget;
        const data = new FormData(form);
        data.append("access_key", "9cdbb97c-50b4-4778-b970-cdac61dfff9a");
        setStatus("sending");

        try {
            const res = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                body: data,
            });
            const result = await res.json();
            if (!result.success) throw new Error(result.message);
            form.reset();
            setMessage("");
            setStatus("sent");
        } catch {
            setStatus("error");
        }
    };

    return (
  <section id="contact" className="section contact-section">
    <div className="container contact">
      <div className="contact-info">
        <h2>Tell us what you want to build</h2>
        <p>A few lines are enough. We will ask the rest on a call.</p>
        <h3>What happens next</h3>
        <ol>
          <li>We read your message</li>
          <li>We talk on a short call</li>
          <li>You get a plan and a price</li>
        </ol>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="row">
          <div>
            <label htmlFor="name">Name</label>
            <input id="name" name="name" placeholder="Enter Name" autoComplete="name" required />
          </div>
          <div>
            <label htmlFor="email">Email</label>
            <input id="email" name="email" type="email" placeholder="Enter Email" autoComplete="email" required />
          </div>
        </div>

        <div>
          <label htmlFor="message">Message</label>
          <textarea
            id="message"
            name="message"
            rows="5"
            placeholder="Enter Message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
          />
        </div>

        <button className="btn" disabled={status === "sending"}>
          {status === "sending" ? "Sending..." : "Send message"}
        </button>

        <p role="status">
          {status === "sent" && "Thanks! Your message has been sent."}
          {status === "error" && "Message not sent. Please try again."}
        </p>
      </form>
    </div>
  </section>
);
}