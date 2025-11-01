import { useState } from "react";

export default function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "error" | "sent">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      setStatus("error");
      return;
    }

    setStatus("loading");

    // Simulasi pengiriman data
    setTimeout(() => {
      setStatus("sent");
      setEmail("");
    }, 1500);
  };

  return (
    <section className="bg-[#041416] text-white py-12">
      <div className="container mx-auto text-center px-6">
        <h4 className="text-2xl font-semibold mb-2">Join Our Newsletter</h4>
        <p className="text-gray-300 mb-6">
          Subscribe to our newsletter and receive the latest news about our products and services!
        </p>

        <form
          onSubmit={handleSubmit}
          className="max-w-md mx-auto flex flex-col sm:flex-row items-center justify-center gap-3"
        >
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full sm:flex-1 p-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-teal-400"
          />
          <button
            type="submit"
            className="bg-teal-500 hover:bg-teal-400 text-white font-semibold px-6 py-3 rounded-lg transition"
          >
            Subscribe
          </button>
        </form>

        {/* Status messages */}
        {status === "loading" && <p className="text-teal-400 mt-3">Loading...</p>}
        {status === "error" && <p className="text-red-400 mt-3">Please enter a valid email.</p>}
        {status === "sent" && (
          <p className="text-green-400 mt-3">Your subscription request has been sent. Thank you!</p>
        )}
      </div>
    </section>
  );
}
