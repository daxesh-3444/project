import { faQuoteLeft, faQuoteRight } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
export default function Testimonials() {
  return (
    <section className="bg-blue-50 py-12">
      <div className="max-w-7xl mx-auto px-4">
        {/* Title */}
        <div className="text-center mb-10" data-aos="fade-up">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
            Testimonials
          </h2>
          <div className="w-16 h-1 bg-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">
            Necessitatibus eius consequatur ex aliquid fuga eum quidem sint
            consectetur velit
          </p>
        </div>

        {/* Testimonials Wrapper */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Testimonial 1 */}
          <div className="bg-white shadow-lg rounded-lg p-6 flex flex-col" data-aos="fade-up" data-aos-delay="100">
            <div className="flex items-center mb-4">
              <img
                src="https://bootstrapmade.com/content/demo/iLanding/assets/img/testimonials/testimonials-1.jpg"
                alt="Saul Goodman"
                className="w-16 h-16 rounded-full border-4 border-gray-100"
              />
              <div className="ml-4">
                <h3 className="text-lg font-semibold text-gray-800">
                  Saul Goodman
                </h3>
                <p className="text-sm text-gray-500">Ceo & Founder</p>
                <div className="text-yellow-400 mt-1">★★★★★</div>
              </div>
            </div>
            <p className="text-gray-600 italic">
              <FontAwesomeIcon
                icon={faQuoteLeft}
                size="2x"
                className="mr-2 text-blue-400"
              />
              Proin iaculis purus consequat sem cure digni ssim donec porttitora
              entum suscipit rhoncus. Accusantium quam, ultricies eget id,
              aliquam eget nibh et. Maecen aliquam, risus at semper.
              <FontAwesomeIcon
                icon={faQuoteRight}
                size="2x"
                className="mr-2 text-blue-400"
              />
            </p>
          </div>

          {/* Testimonial 2 */}
          <div className="bg-white shadow-lg rounded-lg p-6 flex flex-col" data-aos="fade-up" data-aos-delay="200">
            <div className="flex items-center mb-4">
              <img
                src="https://bootstrapmade.com/content/demo/iLanding/assets/img/testimonials/testimonials-2.jpg"
                alt="Sara Wilsson"
                className="w-16 h-16 rounded-full border-4 border-gray-100"
              />
              <div className="ml-4">
                <h3 className="text-lg font-semibold text-gray-800">
                  Sara Wilsson
                </h3>
                <p className="text-sm text-gray-500">Designer</p>
                <div className="text-yellow-400 mt-1">★★★★★</div>
              </div>
            </div>
            <p className="text-gray-600 italic">
              <FontAwesomeIcon
                icon={faQuoteLeft}
                size="2x"
                className="mr-2 text-blue-400"
              />
              Export tempor illum tamen malis malis eram quae irure esse labore
              quem cillum quid cillum eram malis quorum velit fore eram velit
              sunt aliqua noster fugiat irure amet legam anim culpa.
              <FontAwesomeIcon
                icon={faQuoteRight}
                size="2x"
                className="mr-2 text-blue-400"
              />
            </p>
          </div>

          {/* Testimonial 3 */}
          <div className="bg-white shadow-lg rounded-lg p-6 flex flex-col" data-aos="fade-up" data-aos-delay="300">
            <div className="flex items-center mb-4">
              <img
                src="https://bootstrapmade.com/content/demo/iLanding/assets/img/testimonials/testimonials-3.jpg"
                alt="Sara Wilsson"
                className="w-16 h-16 rounded-full border-4 border-gray-100"
              />
              <div className="ml-4">
                <h3 className="text-lg font-semibold text-gray-800">
                  {" "}
                  Jena Karlis
                </h3>

                <p className="text-sm text-gray-500">Store Owner</p>
                <div className="text-yellow-400 mt-1">★★★★★</div>
              </div>
            </div>
            <p className="text-gray-600 italic">
              <FontAwesomeIcon
                icon={faQuoteLeft}
                size="2x"
                className="mr-2 text-blue-400"
              />
              Enim nisi quem export duis labore cillum quae magna enim sint
              quorum nulla quem veniam duis minim tempor labore quem eram duis
              noster aute amet eram fore quis sint minim.
              <FontAwesomeIcon
                icon={faQuoteRight}
                size="2x"
                className="mr-2 text-blue-400"
              />
            </p>
          </div>

          {/* Testimonial 4 */}
          <div className="bg-white shadow-lg rounded-lg p-6 flex flex-col" data-aos="fade-up" data-aos-delay="400">
            <div className="flex items-center mb-4">
              <img
                src="https://bootstrapmade.com/content/demo/iLanding/assets/img/testimonials/testimonials-4.jpg"
                alt="Sara Wilsson"
                className="w-16 h-16 rounded-full border-4 border-gray-100"
              />
              <div className="ml-4">
                <h3 className="text-lg font-semibold text-gray-800">
                  Matt Brandon
                </h3>
                <p className="text-sm text-gray-500">Freelancer</p>
                <div className="text-yellow-400 mt-1">★★★★★</div>
              </div>
            </div>
            <p className="text-gray-600 italic">
              <FontAwesomeIcon
                icon={faQuoteLeft}
                size="2x"
                className="mr-2 text-blue-400"
              />
              Fugiat enim eram quae cillum dolore dolor amet nulla culpa multos
              export minim fugiat minim velit minim dolor enim duis veniam ipsum
              anim magna sunt elit fore quem dolore labore illum veniam.
              <FontAwesomeIcon
                icon={faQuoteRight}
                size="2x"
                className="mr-2 text-blue-400"
              />
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
