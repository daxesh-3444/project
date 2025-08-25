import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLocationDot, faPhone } from "@fortawesome/free-solid-svg-icons";
import { faEnvelope } from "@fortawesome/free-regular-svg-icons";
import Footer from "./Footer";

export default function ContactSection() {
  return (
    <section className="bg-blue-50 py-12" id="contact">
      <div className="text-center mb-10" data-aos="fade-up">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
          Contact
        </h2>
        <div className="w-16 h-1 bg-blue-600 mx-auto mb-4"></div>
        <p className="text-gray-600 text-sm md:text-base">
          Necessitatibus eius consequatur ex aliquid fuga eum quidem sint
          consectetur velit
        </p>
      </div>
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-8" data-aos="fade-up" data-aos-delay="100">
        {/* Left Side - Contact Info */}
        <div className="bg-blue-600 text-white p-8 rounded-2xl shadow-lg" data-aos="fade-up" data-aos-delay="200">
          <h2 className="text-3xl font-bold mb-4">Contact Info</h2>
          <p className="mb-8">
            Praesent sapien massa, convallis a pellentesque nec, egestas non
            nisi. Vestibulum ante ipsum primis.
          </p>

          {/* Location */}
          <div className="flex items-start mb-6" data-aos="fade-up" data-aos-delay="300">
            <div className="bg-blue-500 p-3 rounded-full mr-4">
              <FontAwesomeIcon icon={faLocationDot} />
            </div>
            <div>
              <h4 className="text-lg font-semibold">Our Location</h4>
              <p>
                A108 Adam Street
                <br />
                New York, NY 535022
              </p>
            </div>
          </div>

          {/* Phone */}
          <div className="flex items-start mb-6" data-aos="fade-up" data-aos-delay="400">
            <div className="bg-blue-500 p-3 rounded-full mr-4">
              <FontAwesomeIcon icon={faPhone} />
            </div>
            <div>
              <h4 className="text-lg font-semibold">Phone Number</h4>
              <p>
                +1 5589 55488 55
                <br />
                +1 6678 254445 41
              </p>
            </div>
          </div>

          {/* Email */}
          <div className="flex items-start" data-aos="fade-up" data-aos-delay="500">
            <div className="bg-blue-500 p-3 rounded-full mr-4">
              <FontAwesomeIcon icon={faEnvelope} />
            </div>
            <div>
              <h4 className="text-lg font-semibold">Email Address</h4>
              <p>
                info@example.com
                <br />
                contact@example.com
              </p>
            </div>
          </div>
        </div>

        {/* Right Side - Contact Form */}
        <div className="bg-white p-8 rounded-2xl shadow-lg" data-aos="fade-up" data-aos-delay="300">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            Get In Touch
          </h2>
          <p className="text-gray-600 mb-6">
            Praesent sapien massa, convallis a pellentesque nec, egestas non
            nisi. Vestibulum ante ipsum primis.
          </p>
          <form className="space-y-4" data-aos="fade-up" data-aos-delay="200">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Your Name"
                className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="email"
                placeholder="Your Email"
                className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <input
              type="text"
              placeholder="Subject"
              className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <textarea
              placeholder="Message"
              rows="5"
              className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            ></textarea>
            <button
              type="submit"
              className="w-full md:w-auto bg-blue-600 text-white px-6 py-3 rounded-full hover:bg-blue-700 transition"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
