import { FaFacebookF, FaInstagram, FaLinkedinIn, FaXTwitter } from "react-icons/fa6";

export default function SubFooter() {
  return (
    <footer className="bg-[#041416] text-gray-300 py-10">
      {/* Container disamakan dengan WhyChooseUs */}
      <div className="max-w-6xl mx-auto px-4 md:px-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
        
        {/* Column 1 - Contact */}
        <div>
          <h2 className="text-extSubFooterTitleLink text-lg font-semibold mb-4">
            Contact
          </h2>
          <p className="leading-[1.95]">
            <span className="font-semibold">Taufik:</span> +61 401 170 136 <br />
            <span className="font-semibold">Andrew:</span> +61 426 878 005<br />
          </p>
        </div>


        {/* Column 2 - Services & Links (Lebar lebih besar) */}
        <div className="md:col-span-2">
          <h2 className="text-lg font-semibold mb-4 text-extSubFooterTitleLink">Our Services</h2>
          <ul className="grid grid-cols-2 gap-y-2 gap-x-6">

            {/* Main Services */}
            <li className="text-gray-300">› Airport Transfer</li>
            <li className="text-gray-300">› Hotel Transfer</li>
            <li className="text-gray-300">› Tours / Sightseeing</li>
            <li className="text-gray-300">› Special Events</li>

            {/* Additional Services */}
            <li className="text-gray-300">› Wedding Service</li>
            <li className="text-gray-300">› Student Service</li>
            <li className="text-gray-300">› Corporate Service</li>
            <li className="text-gray-300">› Property Tour Service</li>

          </ul>
        </div>

        {/* Column 3 - Social Media */}
        <div>
          <h2 className="text-extSubFooterTitleLink text-lg font-semibold mb-4">Follow Us</h2>
          <p className="mb-4 text-sm leading-relaxed max-w-xs">
            Connect with us on social media for updates, promotions, and travel inspiration.
          </p>
          <div className="flex space-x-4">
            <a href="#" className="border border-gray-500 rounded-full p-2 hover:bg-teal-400 hover:text-black transition">
              <FaXTwitter />
            </a>
            <a href="#" className="border border-gray-500 rounded-full p-2 hover:bg-teal-400 hover:text-black transition">
              <FaFacebookF />
            </a>
            <a href="#" className="border border-gray-500 rounded-full p-2 hover:bg-teal-400 hover:text-black transition">
              <FaInstagram />
            </a>
            <a href="#" className="border border-gray-500 rounded-full p-2 hover:bg-teal-400 hover:text-black transition">
              <FaLinkedinIn />
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}
