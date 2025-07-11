import React from "react";
import "./plan.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faInstagram } from "@fortawesome/free-brands-svg-icons";
import { faFacebook } from "@fortawesome/free-brands-svg-icons";
import { faYoutube } from "@fortawesome/free-brands-svg-icons";
import { faTwitter } from "@fortawesome/free-brands-svg-icons";

function Plan() {
  return (
    <div>
      <div className="d-flex flex-column justify-content-center align-items-center mt-5">
        <h1 >Our Plans</h1>
          <p>Elevate your living with our cleaning subscription plan.</p>
      </div>
      <div class="container py-5">
        <div class="row g-4 justify-content-center">
          <div class="col-md-6 col-lg-4">
            <div class="card h-100 text-center shadow-sm">
              <div class="card-body">
                <h5 class="card-title">The Weekly Plan</h5>
                <h2 class="display-4 fw-bold">$480</h2>
                <p class="text-muted">Every month</p>
                <button class="btn btn-dark rounded-pill px-4 mb-3">
                  Select
                </button>
              </div>
              <ul class="list-group list-group-flush text-start px-4 mb-4">
                <li class="list-group-item border-0">→ I’m a benefit</li>
                <li class="list-group-item border-0">→ I’m a benefit</li>
                <li class="list-group-item border-0">→ I’m a benefit</li>
                <li class="list-group-item border-0">→ I’m a benefit</li>
                <li class="list-group-item border-0">→ I’m a benefit</li>
              </ul>
            </div>
          </div>
          <div class="col-md-6 col-lg-4">
            <div class="card h-100 text-center shadow-sm highlight">
              <span class="badge bg-dark text-white">Best Value</span>
              <div class="card-body">
                <h5 class="card-title">The Bi-Monthly Plan</h5>
                <h2 class="display-4 fw-bold">$280</h2>
                <p class="text-muted">Every month</p>
                <button class="btn btn-dark rounded-pill px-4 mb-3">
                  Select
                </button>
              </div>
              <ul class="list-group list-group-flush text-start px-4 mb-4">
                <li class="list-group-item border-0">→ I’m a benefit</li>
                <li class="list-group-item border-0">→ I’m a benefit</li>
                <li class="list-group-item border-0">→ I’m a benefit</li>
                <li class="list-group-item border-0">→ I’m a benefit</li>
                <li class="list-group-item border-0">→ I’m a benefit</li>
              </ul>
            </div>
          </div>
          <div class="col-md-6 col-lg-4">
            <div class="card h-100 text-center shadow-sm">
              <div class="card-body">
                <h5 class="card-title">The Office Plan</h5>
                <h2 class="display-4 fw-bold">$950</h2>
                <p class="text-muted">Every month</p>
                <button class="btn btn-dark rounded-pill px-4 mb-3">
                  Select
                </button>
              </div>
              <ul class="list-group list-group-flush text-start px-4 mb-4">
                <li class="list-group-item border-0">→ I’m a benefit</li>
                <li class="list-group-item border-0">→ I’m a benefit</li>
                <li class="list-group-item border-0">→ I’m a benefit</li>
                <li class="list-group-item border-0">→ I’m a benefit</li>
                <li class="list-group-item border-0">→ I’m a benefit</li>
              </ul>
            </div>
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

export default Plan;
