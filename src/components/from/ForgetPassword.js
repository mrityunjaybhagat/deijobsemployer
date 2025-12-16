// Login.js
const ForgetPassword = ({ setActiveForm }) => (
            <div
            id="forget_form"
            className="bg-white text-black p-3 form_div"
          >
            <h5>Forget Password</h5>
            <form 
            onSubmit={(e) => {
              e.preventDefault();
              // later: call your API here
            }} 
            className="mt-4">
              <div className="mb-3">
                <label htmlFor="forget_email" className="form-label">
                  Email Adress
                </label>
                <input
                  type="email"
                  className="form-control fs-8 required"
                  id="forget_email"
                  placeholder="Business Email"
                />
              </div>
              <div className="d-none" id="forget_2">
                <div className="mb-3">
                  <label htmlFor="forget_password" className="form-label">
                    Password
                  </label>
                  <input
                    type="password"
                    className="form-control fs-8"
                    id="forget_password"
                    placeholder="Password"
                  />
                </div>
                <div className="mb-3">
                  <div className="fg_otp_div row text-center mt-5">
                    <div className="col">
                      <input name="code" className="code-input" required="" />
                    </div>
                    <div className="col">
                      <input name="code" className="code-input" required="" />
                    </div>
                    <div className="col">
                      <input name="code" className="code-input" required="" />
                    </div>
                    <div className="col">
                      <input name="code" className="code-input" required="" />
                    </div>
                    <div className="col">
                      <input name="code" className="code-input" required="" />
                    </div>
                    <div className="col">
                      <input name="code" className="code-input" required="" />
                    </div>
                  </div>
                </div>
                <div>
                  <button
                    className="btn btn-block text-white py-2 px-5 fw-m fs-s my-3 "
                    id="reset_password"
                    data-loading-text="<i className='fa fa-circle-o-notch fa-spin'></i> Loading..."
                  >
                    Reset Password
                  </button>
                </div>
              </div>
              <div>
                <button
                  className="btn btn-block text-white py-2 px-5 fw-m fs-s my-3 "
                  id="employer_forget"
                  data-loading-text="<i className='fa fa-circle-o-notch fa-spin'></i> Loading..."
                >
                  Send Otp
                </button>
              </div>
            </form>
            <div>
              <p className="fw-medium mb-4">
                New user?{" "}
                <a
                  href="#"
                  className="float-end fw-bold txt-primary"
                  id="register_link_forget"
                  onClick={(e) => { e.preventDefault(); setActiveForm("register"); }}
                >
                  Create Account
                </a>
              </p>
            </div>
          </div>
);

export default ForgetPassword;