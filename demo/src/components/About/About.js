import React from "react";
import "./about.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faInstagram } from "@fortawesome/free-brands-svg-icons";
import { faFacebook } from "@fortawesome/free-brands-svg-icons";
import { faYoutube } from "@fortawesome/free-brands-svg-icons";
import { faTwitter } from "@fortawesome/free-brands-svg-icons";

function About() {
  return (
    <div>
      <div className="text-center mt-5">
        <h1>About Us</h1>
        <h4>
          Our story is a passion for <br />
          clean homes and happy clients
        </h4>
      </div>
      <div class="container my-5">
        <div class="ratio ratio-16x9">
          <iframe
            src="https://youtube.com/shorts/neE7uisXKZU?si=CCmfJfWxnW-Esagk"
            title="Cleaning Video"
            allowfullscreen
          ></iframe>
        </div>
      </div>
      <div class="container py-5">
        <div class="row align-items-center">
          <div class="col-md-6 mb-4 mb-md-0">
            <img
              src="https://static.wixstatic.com/media/c837a6_6e571ce38c9d4d00a3b0d80a7a02087a~mv2.jpg/v1/fill/w_845,h_583,al_r,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/c837a6_6e571ce38c9d4d00a3b0d80a7a02087a~mv2.jpg"
              alt="Who We Are"
              class="img-fluid rounded"
            />
          </div>
          <div class="col-md-6">
            <h2 class="fw-bold mb-3">Who We Are</h2>
            <p>
              I'm a paragraph. Click here to add your own text and edit me. It’s
              easy. Just click “Edit Text” or double click me to add your own
              content and make changes to the font. I’m a great place for you to
              tell a story and let your users know a little more about you.
            </p>
          </div>
        </div>
      </div>
      <div>
        <h1 class="text-center mt-5">Our Stellar Team</h1>
      </div>
      <div class="container py-5">
        <div class="row g-4">
          <div class="col-12 col-sm-6 col-md-4 col-lg-3">
            <div class="team-card">
              <img
                src="https://static.wixstatic.com/media/c837a6_0ec0d6f727d94c21b1ed196548ea0ac5~mv2.jpg/v1/crop/x_64,y_174,w_896,h_618/fill/w_335,h_231,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/templatesdrive_35mm_film_portrait_of_an_American_woman_owner_of_a18f183b-b73e-4d37-9be7-2c.jpg"
                alt="Roni Lavine"
              />
              <div class="p-3">
                <h5 class="mb-1">Roni Lavine</h5>
                <p class="mb-2 small text-muted">CEO</p>
                <p class="mb-0 small text-muted">
                  This is your Team Member description. Use this space to write
                  a brief description of this person’s role and
                  responsibilities, or add a short bio.
                </p>
              </div>
            </div>
          </div>
          <div class="col-12 col-sm-6 col-md-4 col-lg-3">
            <div class="team-card">
              <img
                src="https://static.wixstatic.com/media/c837a6_3505178adc624e40949609be8143e080~mv2.jpg/v1/crop/x_0,y_159,w_1024,h_706/fill/w_335,h_231,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/templatesdrive_35mm_film_portrait_of_an_african_american_male_9fdc7ca8-e1c6-4547-9f2a-c2ed.jpg"
                alt="Shonad Evian"
              />
              <div class="p-3">
                <h5 class="mb-1">Shonad Evian</h5>
                <p class="mb-2 small text-muted">CTO</p>
                <p class="mb-0 small text-muted">
                  This is your Team Member description. Use this space to write
                  a brief description of this person’s role and
                  responsibilities, or add a short bio.
                </p>
              </div>
            </div>
          </div>
          <div class="col-12 col-sm-6 col-md-4 col-lg-3">
            <div class="team-card">
              <img
                src="https://static.wixstatic.com/media/c837a6_2bc9b0e9daaa4a79ac777d2d7732d172~mv2.jpg/v1/crop/x_0,y_73,w_2048,h_1412/fill/w_335,h_231,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/WixTemplates_a_natural_photograph_full_body_shot_of_a_Ukranian__0e47322e-8dd2-4114-a528-93.jpg"
                alt="Yul Mclean"
              />
              <div class="p-3">
                <h5 class="mb-1">Yul Mclean</h5>
                <p class="mb-2 small text-muted">Cleaner</p>
                <p class="mb-0 small text-muted">
                  This is your Team Member description. Use this space to write
                  a brief description of this person’s role and
                  responsibilities, or add a short bio.
                </p>
              </div>
            </div>
          </div>
          <div class="col-12 col-sm-6 col-md-4 col-lg-3">
            <div class="team-card">
              <img
                src="https://static.wixstatic.com/media/c837a6_2f74a7a3826b40d3a9a642cdcfcf13ca~mv2.jpg/v1/crop/x_135,y_259,w_1737,h_1198/fill/w_335,h_231,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/WixTemplates_a_natural_photograph_full_body_shot_of_a_American__eec81e17-e004-4250-a8c7-af.jpg"
                alt="Jade Leno"
              />
              <div class="p-3">
                <h5 class="mb-1">Jade Leno</h5>
                <p class="mb-2 small text-muted">Cleaner</p>
                <p class="mb-0 small text-muted">
                  This is your Team Member description. Use this space to write
                  a brief description of this person’s role and
                  responsibilities, or add a short bio.
                </p>
              </div>
            </div>
          </div>
          <div className="container py-5">
            <div className="row g-4">
              <div className="col-sm-6 col-md-4 col-lg-3">
                <div className="bg-warning-subtle rounded overflow-hidden team-card">
                  <img
                    src="https://static.wixstatic.com/media/c837a6_4ca4f70a725a464d8df6dbbc1e856493~mv2.jpg/v1/crop/x_203,y_419,w_1641,h_1132/fill/w_335,h_231,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/templatesdrive_35mm_film_portrait_of_a_native_american_male_cle_d1379215-fc6d-41ce-ac27-07.jpg"
                    alt="Lewis Baraka"
                    className="img-fluid w-100"
                  />
                  <div className="p-3">
                    <h5 className="mb-1">Lewis Baraka</h5>
                    <p className="mb-2 small fw-semibold">Cleaner</p>
                    <p className="mb-0 small text-muted">
                      This is your Team Member description. Use this space to
                      write a brief description of this person’s role and
                      responsibilities, or add a short bio.
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-sm-6 col-md-4 col-lg-3">
                <div className="bg-warning-subtle rounded overflow-hidden team-card">
                  <img
                    src="https://static.wixstatic.com/media/c837a6_62e2dad757e94d77b7406a9e7cf752cd~mv2.jpg/v1/crop/x_83,y_77,w_925,h_638/fill/w_335,h_231,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/templatesdrive_a_natural_photograph_full_body_shot_of_an_asian__371df7fb-d7df-454b-9e9c-c6.jpg"
                    alt="Coral Tyde"
                    className="img-fluid w-100"
                  />
                  <div className="p-3">
                    <h5 className="mb-1">Coral Tyde</h5>
                    <p className="mb-2 small fw-semibold">Cleaner</p>
                    <p className="mb-0 small text-muted">
                      This is your Team Member description. Use this space to
                      write a brief description of this person’s role and
                      responsibilities, or add a short bio.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="container my-5">
        <h2 class="text-center fw-bold mb-5">Frequently asked questions</h2>
        <ul class="nav nav-tabs mb-4" id="faqTabs" role="tablist">
          <li class="nav-item" role="presentation">
            <button
              class="nav-link active fw-bold"
              id="general-tab"
              data-bs-toggle="tab"
              data-bs-target="#general"
              type="button"
              role="tab"
            >
              General
            </button>
          </li>
          <li class="nav-item" role="presentation">
            <button
              class="nav-link"
              id="setup-tab"
              data-bs-toggle="tab"
              data-bs-target="#setup"
              type="button"
              role="tab"
            >
              Setting up FAQs
            </button>
          </li>
        </ul>
        <div class="tab-content" id="faqTabsContent">
          <div class="tab-pane fade show active" id="general" role="tabpanel">
            <div class="accordion" id="accordionGeneral">
              <div class="accordion-item">
                <h2 class="accordion-header" id="headingOne">
                  <button
                    class="accordion-button"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#collapseOne"
                  >
                    What is an FAQ section?
                  </button>
                </h2>
                <div
                  id="collapseOne"
                  class="accordion-collapse collapse show"
                  data-bs-parent="#accordionGeneral"
                >
                  <div class="accordion-body">
                    An FAQ section can be used to quickly answer common
                    questions about your business like “Where do you ship to?”,
                    “What are your opening hours?”, or “How can I book a
                    service?”.
                  </div>
                </div>
              </div>
              <div class="accordion-item">
                <h2 class="accordion-header" id="headingTwo">
                  <button
                    class="accordion-button collapsed"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#collapseTwo"
                  >
                    Why do FAQs matter?
                  </button>
                </h2>
                <div
                  id="collapseTwo"
                  class="accordion-collapse collapse"
                  data-bs-parent="#accordionGeneral"
                >
                  <div class="accordion-body">
                    FAQs help reduce repetitive inquiries and build trust with
                    your customers by providing helpful info upfront.
                  </div>
                </div>
              </div>
              <div class="accordion-item">
                <h2 class="accordion-header" id="headingThree">
                  <button
                    class="accordion-button collapsed"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#collapseThree"
                  >
                    Where can I add my FAQs?
                  </button>
                </h2>
                <div
                  id="collapseThree"
                  class="accordion-collapse collapse"
                  data-bs-parent="#accordionGeneral"
                >
                  <div class="accordion-body">
                    You can add FAQs on your website, product page, or any
                    section where you expect common questions.
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="tab-pane fade" id="setup" role="tabpanel">
            <p class="mt-3">
              You can create a new FAQ using a CMS, or hardcode in your page
              depending on your setup.
            </p>
          </div>
        </div>
      </div>
      <div>
        <div className="bg-cover d-flex justify-content-center align-items-center">
          <div className="form-card">
            <h3 className="text-center mb-3">Work with Us</h3>
            <p className="text-center mb-4">
              Join our team for a fulfilling <br /> and rewarding career.
            </p>
            <form>
              <div className="row g-3">
                <div className="col-md-6">
                  <label className="form-label">First name *</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Enter first name"
                  />
                </div>
                <div className="col-md-6">
                  <label className="form-label">Last name *</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Enter last name"
                  />
                </div>
                <div className="col-12">
                  <label className="form-label">Email *</label>
                  <input
                    type="email"
                    className="form-control"
                    placeholder="Enter email"
                  />
                </div>
                <div className="col-md-6">
                  <label className="form-label">Phone number *</label>
                  <input
                    type="tel"
                    className="form-control"
                    placeholder="+91 00000 00000"
                  />
                </div>
                <div className="col-md-6">
                  <label className="form-label">Position *</label>
                  <select className="form-select">
                    <option defaultValue>Select position</option>
                    <option>Full Time</option>
                    <option>Part Time</option>
                  </select>
                </div>
                <div className="col-12">
                  <label className="form-label">Tell us more</label>
                  <textarea
                    className="form-control"
                    rows="4"
                    placeholder="Write something..."
                  ></textarea>
                </div>
                <div className="col-12 text-center mt-3">
                  <button type="submit" className="btn btn-dark">
                    Apply Now
                  </button>
                </div>
              </div>
            </form>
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
}

export default About;
