import React from "react";
import "./service.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faInstagram } from "@fortawesome/free-brands-svg-icons";
import { faFacebook } from "@fortawesome/free-brands-svg-icons";
import { faYoutube } from "@fortawesome/free-brands-svg-icons";
import { faTwitter } from "@fortawesome/free-brands-svg-icons";


function Service() {
  return (
    <div className="service">
      <div className="text-center mt-5">
        <h1>Our Services</h1>
        <h4>What can we clean for your today</h4>
      </div>
      <div className="container py-5">
        <div className="row align-items-center border-bottom py-4">
          <div className="col-3 col-md-2">
            <img
              src="https://static.wixstatic.com/media/84770f_a28eabedca454c768ad165ba8b0501ec~mv2.jpg/v1/fill/w_175,h_175,fp_0.50_0.50,q_80,usm_0.66_1.00_0.01,enc_auto/84770f_a28eabedca454c768ad165ba8b0501ec~mv2.jpg"
              className="img-fluid rounded"
              alt="Deep Cleaning"
            />
          </div>
          <div className="col-9 col-md-6">
            <h5 className="fw-bold">Deep Cleaning</h5>
            <p className="mb-0">
              Thorough cleaning in every nook and cranny of your home.
            </p>
          </div>
          <div className="col-6 col-md-2 text-md-end mt-3 mt-md-0 fw-bold">
            $100
          </div>
          <div className="col-6 col-md-2 text-md-end mt-2 mt-md-0">
            <button className="btn btn-dark rounded-pill px-4">
              Book a Cleaner
            </button>
          </div>
        </div>
        <div className="row align-items-center border-bottom py-4">
          <div className="col-3 col-md-2">
            <img
              src="https://static.wixstatic.com/media/c837a6_c36985cdbd414119ac2158a06e3c0c00~mv2.jpg/v1/fill/w_175,h_175,fp_0.50_0.50,q_80,usm_0.66_1.00_0.01,enc_auto/c837a6_c36985cdbd414119ac2158a06e3c0c00~mv2.jpg"
              className="img-fluid rounded"
              alt="Furniture Cleaning"
            />
          </div>
          <div className="col-9 col-md-6">
            <h5 className="fw-bold">Furniture Cleaning</h5>
            <p className="mb-0">
              Ensuring your furniture is refreshed, sanitized, and looks as good
              as new.
            </p>
          </div>
          <div className="col-6 col-md-2 text-md-end mt-3 mt-md-0 fw-bold">
            $150
          </div>
          <div className="col-6 col-md-2 text-md-end mt-2 mt-md-0">
            <button className="btn btn-dark rounded-pill px-4">
              Book a Cleaner
            </button>
          </div>
        </div>
        <div className="row align-items-center py-4">
          <div className="col-3 col-md-2">
            <img
              src="https://static.wixstatic.com/media/c837a6_922f69f0ad3d4e8fb2783b182608d39c~mv2.jpg/v1/fill/w_175,h_175,fp_0.50_0.50,q_80,usm_0.66_1.00_0.01,enc_auto/c837a6_922f69f0ad3d4e8fb2783b182608d39c~mv2.jpg"
              className="img-fluid rounded"
              alt="Kitchen Cleaning"
            />
          </div>
          <div className="col-9 col-md-6">
            <h5 className="fw-bold">Kitchen Cleaning</h5>
            <p className="mb-0">Leaving your kitchen spotless and hygienic.</p>
          </div>
          <div className="col-6 col-md-2 text-md-end mt-3 mt-md-0 fw-bold">
            $200
          </div>
          <div className="col-6 col-md-2 text-md-end mt-2 mt-md-0">
            <button className="btn btn-dark rounded-pill px-4">
              Book a Cleaner
            </button>
          </div>
        </div>
      </div>
      <div className="container py-5">
        <div className="row align-items-center border-bottom py-4">
          <div className="col-3 col-md-2">
            <img
              src="https://static.wixstatic.com/media/c837a6_d358929fbebb4420a41fad5e64d3429c~mv2.jpg/v1/fill/w_175,h_175,fp_0.50_0.50,q_80,usm_0.66_1.00_0.01,enc_auto/c837a6_d358929fbebb4420a41fad5e64d3429c~mv2.jpg"
              className="img-fluid rounded"
              alt="Deep Cleaning"
            />
          </div>
          <div className="col-9 col-md-6">
            <h5 className="fw-bold">Move In/Move Out</h5>
            <p className="mb-0">
              Hassle-free cleaning for a smooth transition.
            </p>
          </div>
          <div className="col-6 col-md-2 text-md-end mt-3 mt-md-0 fw-bold">
            $300
          </div>
          <div className="col-6 col-md-2 text-md-end mt-2 mt-md-0">
            <button className="btn btn-dark rounded-pill px-4">
              Book a Cleaner
            </button>
          </div>
        </div>
        <div className="row align-items-center border-bottom py-4">
          <div className="col-3 col-md-2">
            <img
              src="https://static.wixstatic.com/media/c837a6_0c09417837a04f32aa6ffd0cca879d36~mv2.jpeg/v1/fill/w_175,h_175,fp_0.50_0.50,q_80,usm_0.66_1.00_0.01,enc_auto/c837a6_0c09417837a04f32aa6ffd0cca879d36~mv2.jpeg"
              className="img-fluid rounded"
              alt="Furniture Cleaning"
            />
          </div>
          <div className="col-9 col-md-6">
            <h5 className="fw-bold">Laundry</h5>
            <p className="mb-0">
              Washing, folding and ironing, providing you with neatly pressed
              clothes.
            </p>
          </div>
          <div className="col-6 col-md-2 text-md-end mt-3 mt-md-0 fw-bold">
            5$ per LB
          </div>
          <div className="col-6 col-md-2 text-md-end mt-2 mt-md-0">
            <button className="btn btn-dark rounded-pill px-4">
              Book a Cleaner
            </button>
          </div>
        </div>
        <div className="row align-items-center py-4">
          <div className="col-3 col-md-2">
            <img
              src="https://static.wixstatic.com/media/c837a6_8e4e5fd7c67340f980d7abe6d99a3267~mv2.jpg/v1/fill/w_175,h_175,fp_0.50_0.50,q_80,usm_0.66_1.00_0.01,enc_auto/c837a6_8e4e5fd7c67340f980d7abe6d99a3267~mv2.jpg"
              className="img-fluid rounded"
              alt="Kitchen Cleaning"
            />
          </div>
          <div className="col-9 col-md-6">
            <h5 className="fw-bold">Window Cleaning</h5>
            <p className="mb-0">
              Crystal-clear results, enhancing natural light and a sparkling
              view.
            </p>
          </div>
          <div className="col-6 col-md-2 text-md-end mt-3 mt-md-0 fw-bold">
            $100
          </div>
          <div className="col-6 col-md-2 text-md-end mt-2 mt-md-0">
            <button className="btn btn-dark rounded-pill px-4">
              Book a Cleaner
            </button>
          </div>
        </div>
        <div className="row align-items-center py-4">
          <div className="col-3 col-md-2">
            <img
              src="https://static.wixstatic.com/media/c837a6_a6f1c5955cd64e64beb2924dc940d522~mv2.jpg/v1/fill/w_175,h_175,fp_0.50_0.50,q_80,usm_0.66_1.00_0.01,enc_auto/c837a6_a6f1c5955cd64e64beb2924dc940d522~mv2.jpg"
              className="img-fluid rounded"
              alt="Kitchen Cleaning"
            />
          </div>
          <div className="col-9 col-md-6">
            <h5 className="fw-bold">Office Cleaning</h5>
            <p className="mb-0">
              Tailored to maintain a clean workspace, promoting a productive
              environment.
            </p>
          </div>
          <div className="col-6 col-md-2 text-md-end mt-3 mt-md-0 fw-bold">
            $300
          </div>
          <div className="col-6 col-md-2 text-md-end mt-2 mt-md-0">
            <button className="btn btn-dark rounded-pill px-4">
              Book a Cleaner
            </button>
          </div>
        </div>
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
                  <a>Wix</a>
                </div>
              </div>
            </footer>
    </div>
  );
}

export default Service;
