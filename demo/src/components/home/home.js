import React from "react";
import "./home.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHandHoldingDroplet } from "@fortawesome/free-solid-svg-icons";
import { faTShirt } from "@fortawesome/free-solid-svg-icons";
import { faKey } from "@fortawesome/free-solid-svg-icons";
import { faHouse } from "@fortawesome/free-solid-svg-icons";
import { faInstagram } from "@fortawesome/free-brands-svg-icons";
import { faFacebook } from "@fortawesome/free-brands-svg-icons";
import { faYoutube } from "@fortawesome/free-brands-svg-icons";
import { faTwitter } from "@fortawesome/free-brands-svg-icons";
import { Link } from 'react-router-dom';


const HomeComponent = () => {
  return (
    <div className="home-container">
      <div className="hero">
        <div className="hero-text">
          <h1>
            Remarkably Cleaner.
            <br />
            Amazingly Simpler.
          </h1>
          <p>
            Providing spotless cleaning services for busy people since 2035.
            <br />
            Always on time, always smiling.
          </p>
          <button className="hero-book-btn">Book Now</button>
        </div>
      </div>

      <div className="quote-container">
        <form className="quote-form">
          <h2>Get a Free Estimate</h2>
          <p>Contact us</p>
          <div className="form-grid">
            <input type="text" placeholder="First name *" required />
            <input type="text" placeholder="Last name *" required />
            <input type="email" placeholder="Email *" required />
            <div className="phone-field">
              <select>
                <option value="+91">🇮🇳 +91</option>
                <option value="+1">🇺🇸 +1</option>
              </select>
              <input type="tel" placeholder="Phone number *" required />
            </div>
            <input type="text" placeholder="Address *" required />
            <input type="text" placeholder="City *" required />
            <select required>
              <option value="">Number of rooms *</option>
              <option>1</option>
              <option>2</option>
              <option>3</option>
              <option>4+</option>
            </select>
            <select required>
              <option value="">Choose your service *</option>
              <option>Cleaning</option>
              <option>Plumbing</option>
              <option>Electrical</option>
              <option>Painting</option>
            </select>
          </div>
          <button className="book" type="submit">
            Get a Quote
          </button>
        </form>
      </div>

      <div className="container py-5">
        <h1 className="text-evenly mb-5">Shiny Happy Clients</h1>
        <div className="row g-4">
          {[
            {
              quote: "I’m addicted to the Cleanic!",
              name: "Jane Deirs, AR",
            },
            {
              quote: "My flat looks like a boutique hotel",
              name: "Eric Laguardia, CA",
            },
            {
              quote: "Soft perfection",
              name: "Lena Rogel, RI",
            },
            {
              quote: "I’m obsessed",
              name: "Jean McDermott, CT",
            },
          ].map((item, index) => (
            <div className="col-md-6 col-lg-3" key={index}>
              <div className="p-4 bg-warning-subtle h-100">
                <p>★★★★★</p>
                <h5>“{item.quote}”</h5>
                <p className="mb-1">
                  “I'm a testimonial. Click to edit me and add text that says
                  something nice about you and your services.”
                </p>
                <small>{item.name}</small>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="container5 text-center mt-5">
        <h1 className="text-white">For Anything You Need</h1>
        <h5 className="text-white">Our stellar services</h5>
        <div className="container6 row  justify-content-center  mt-5">
          {[
            "https://images.pexels.com/photos/32550805/pexels-photo-32550805.jpeg?auto=compress&cs=tinysrgb&w=600",
            "https://cdn.pixabay.com/photo/2020/04/21/14/19/contrast-5073265_1280.jpg",
            "https://cdn.pixabay.com/photo/2022/10/03/13/16/houses-7495861_1280.jpg",
          ].map((url, index) => (
            <div className="col-md-6 col-lg-3" key={index}>
              <div className="image-container">
                <img
                  src={url}
                  alt={`Photo ${index + 1}`}
                  className="img-fluid rounded img-hover-zoom"
                />
              </div>
            </div>
          ))}
        </div>
        <div>
          <button className="btn btn-info rounded-pill px-4 mt-5">
            See All Services
          </button>
        </div>
      </div>

      <div className="container8 py-5 bg-warning-subtle">
        <h2 className="text-center mb-4">Featured In</h2>
        <div className="row justify-content-center text-center">
          <div className="col-md-2 fw-bold fs-1">Latch.</div>
          <div className="col-md-2 fst-italic fs-1">Stella Maris</div>
          <div className="col-md-2 fs-1">
            Gasparyan<sup></sup>
          </div>
          <div className="col-md-2 fs-1">VOLVE</div>
          <div className="col-md-2 fst-italic fs-1">
            foreva<sup>*</sup>
          </div>
        </div>
        <div className="text-center mt-2">
          <h2>Before & After</h2>
          <p>Couch cleaning</p>
        </div>
      </div>

      <div className="container9 row g-5 justify-content-center gap-5 mt-5">
        <div className="col-md-6 col-lg-4">
          <img
            src="https://static.wixstatic.com/media/c837a6_35b2191e3ad84e1c96308b04f9716011~mv2.jpg"
            alt="Before"
            className="img-fluid rounded img-hover-zoom"
          />
        </div>
        <div className="col-md-6 col-lg-4">
          <img
            src="https://static.wixstatic.com/media/c837a6_5ae967b8d57e43be9925fc596c264bdb~mv2.jpg"
            alt="After"
            className="img-fluid rounded img-hover-zoom"
          />
        </div>
      </div>

      <div>
        <ul className="ul2">
          <li>Before</li>
          <li>After</li>
        </ul>
      </div>
      <div>
        <div
          className="container-fluid text-white py-5"
          style={{
            background:
              "url('https://static.wixstatic.com/media/c837a6_fd16501d8d69465c8b186e3b560f72dc~mv2.jpg/v1/fill/w_1598,h_594,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/c837a6_fd16501d8d69465c8b186e3b560f72dc~mv2.jpg') center/cover no-repeat",
          }}
        >
          <div className="text-center mb-5">
            <h2 className="fw-bold display-5">How It Works</h2>
          </div>
          <div className="container">
            <div className="row text-center justify-content-center align-items-center">
              <div className="col-md-3 col-6 mb-4">
                <div
                  className="bg-warning rounded-circle d-flex align-items-center justify-content-center mx-auto"
                  style={{ width: 70, height: 70 }}
                >
                  <FontAwesomeIcon
                    icon={faHandHoldingDroplet}
                    size="lg"
                    className="text-dark"
                  />
                </div>

                <p className="mt-3">
                  Choose your desired
                  <br />
                  cleaning service
                </p>
              </div>

              <div className="col-md-1 d-none d-md-flex align-items-center justify-content-center">
                <i className="bi bi-arrow-right fs-3"></i>
              </div>

              <div className="col-md-3 col-6 mb-4">
                <div
                  className="bg-warning rounded-circle d-flex align-items-center justify-content-center mx-auto"
                  style={{ width: 70, height: 70 }}
                >
                  <FontAwesomeIcon
                    icon={faTShirt}
                    size="lg"
                    className="text-dark"
                  />
                </div>

                <p className="mt-3">
                  Use the Cleanic App for
                  <br />
                  laundry pickup
                </p>
              </div>

              <div className="col-md-1 d-none d-md-flex align-items-center justify-content-center"></div>

              <div className="col-md-3 col-6 mb-4">
                <div
                  className="bg-warning rounded-circle d-flex align-items-center justify-content-center mx-auto"
                  style={{ width: 70, height: 70 }}
                >
                  <FontAwesomeIcon
                    icon={faKey}
                    size="lg"
                    className="text-dark"
                  />
                </div>

                <p className="mt-3">
                  Leave us the keys and
                  <br />
                  we'll take care of the rest
                </p>
              </div>

              <div className="col-md-1 d-none d-md-flex align-items-center justify-content-center">
                <i className="bi bi-arrow-right fs-3"></i>
              </div>

              <div className="col-md-3 col-6 mb-4">
                <div
                  className="bg-warning rounded-circle d-flex align-items-center justify-content-center mx-auto"
                  style={{ width: 70, height: 70 }}
                >
                  <FontAwesomeIcon
                    icon={faHouse}
                    size="lg"
                    className="text-dark"
                  />
                </div>
                <p className="mt-3">
                  Welcome back to your
                  <br />
                  home clean home!
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    <div className="py-5 bg-secondary text-light">
  <div className="row align-items-center">
    <div className="col-md-6 text-center mb-4 mb-md-0">
      <h2 className="fw-bold">
        Our Plans &<br />
        Special Discounts
      </h2>
      <p className="mt-3">
        I'm a paragraph. Click here to add your own text <br /> and edit
        me. It's easy. I'm a paragraph. Click here <br /> to add your own
        text and edit me. It's easy.
      </p>
      <a href="#" className="btn btn-light btn-lg mt-3">
        Choose Your Plan
      </a>
    </div>
    <div className="col-md-5 ">
      <div className="card text-dark mx-auto" style={{ maxWidth: "24rem" }}>
        <div className="card-header bg-warning text-center">
          <div className="badge bg-dark text-white mb-2">Best Value</div>
          <h5 className="card-title">The Bi-Monthly Plan</h5>
          <h2 className="display-5 fw-bold">$280</h2>
          <p className="mb-3">Every month</p>
          <button className="btn btn-dark w-75 mx-auto">Select</button>
        </div>
        <ul className="list-group list-group-flush">
          <li className="list-group-item">→ I’m a benefit</li>
          <li className="list-group-item">→ I’m a benefit</li>
          <li className="list-group-item">→ I’m a benefit</li>
          <li className="list-group-item">→ I’m a benefit</li>
          <li className="list-group-item">→ I’m a benefit</li>
        </ul>
      </div>
    </div>
  </div>
</div>

      <div>
        <div className="container py-5">
          <div className="row gap-5 d-flex align-items-center">
            <div className="col-md-4  mb-5">
              <img
                src="https://static.wixstatic.com/media/c837a6_f9b8a34209ad45ccaa1f966670cd5bf9~mv2.jpg"
                alt="Cleaning"
                className="img-fluid rounded"
              />
            </div>
            <div className="col-md-6">
              <h2 className="fw-semibold mb-4">Why Choose The Cleanic</h2>
              <div className="row gy-4">
                {[
                  "Qualified Team",
                  "Same Day Availability",
                  "Outstanding Support",
                  "Eco-Friendly Materials",
                ].map((title, idx) => (
                  <div className="col-6" key={idx}>
                    <div className="d-flex align-items-start">
                      <span className="me-3 text-dark fw-bold">★</span>
                      <div>
                        <h6 className="fw-semibold">{title}</h6>
                        <p className="text-muted small mb-0">
                          I'm a paragraph. Click here to add your own text and
                          edit me. It's easy.
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4">
                <a href="#" className="btn btn-dark px-4 py-2 rounded-pill">
                  Get to Know Us
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div>
        <img
          src="https://static.wixstatic.com/media/c837a6_c333bdc72fb24b2aac15fd8e1a3207cc~mv2.jpg/v1/fill/w_1891,h_910,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/c837a6_c333bdc72fb24b2aac15fd8e1a3207cc~mv2.jpg"
          alt="Cleaning"
          className="img-fluid rounded"
        />
      </div>
      <footer class="colorlast text-dark pt-5 pb-3">
        <div class="container">
          <div class="row text-center text-md-start align-items-start">
            <div class="col-md-3 mb-4">
              <h5 class="fw-bold">
                <span class="me-2">✨</span>The cleanic
              </h5>
              <button class="btn btn-dark rounded-pill px-4 mt-3">
                Book Now
              </button>
            </div>
            <div class="col-md-3 mb-4">
              <h6 class="fw-bold">Legal</h6>
              <ul class="list-unstyled">
                <li>
                  <a href="#" class="text-dark text-decoration-none">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="#" class="text-dark text-decoration-none">
                    Terms & Conditions
                  </a>
                </li>
                <li>
                  <a href="#" class="text-dark text-decoration-none">
                    Refund Policy
                  </a>
                </li>
              </ul>
            </div>
            <div class="col-md-3 mb-4">
              <h6 class="fw-bold">Operating Hours</h6>
              <p class="mb-1">Mon - Fri: 8am - 8pm</p>
              <p class="mb-1">Saturday: 9am - 7pm</p>
              <p class="mb-1">Sunday: 9am - 8pm</p>
              <p class="mt-3 mb-2">Follow us for cleaning tips</p>
              <div class="d-flex gap-3 justify-content-center justify-content-md-start">
                <FontAwesomeIcon
                  icon={faInstagram}
                  size="2x"
                  className="text-danger"
                />
                <FontAwesomeIcon
                  icon={faFacebook}
                  size="2x"
                  className="text-primary"
                />
                <FontAwesomeIcon
                  icon={faYoutube}
                  size="2x"
                  className="text-danger"
                />
                <FontAwesomeIcon
                  icon={faTwitter}
                  size="2x"
                  className="text-info"
                />
              </div>
            </div>
            <div class="col-md-3 mb-4">
              <h6 class="fw-bold">Contact</h6>
              <p class="mb-1">The cleanic</p>
              <p class="mb-1">500 Terry Francine Street</p>
              <p class="mb-1">San Francisco, CA 94158</p>
              <p class="mb-1">123-456-7890</p>
              <p class="mb-0">info@mysite.com</p>
            </div>
          </div>

          <div class="text-center border-top pt-3 mt-3 small">
            © 2035 by The Cleanic. Powered and secured by
            <a
            // href="https://wix.com"
            // class="text-decoration-none text-dark fw-bold"
            >
              Wix
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomeComponent;
