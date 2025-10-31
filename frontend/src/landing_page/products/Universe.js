import React from "react";

function Universe() {
  return (
    <div className="container mt-5 text-center">
      <h1>The Zerodha Universe</h1>
      <p>
        Extend your trading and investment experience even further with our
        partner platforms
      </p>

      {/* First row */}
      <div className="row mt-5">
        <div className="col-md-4 p-3">
          <img
            src="media/images/smallcaseLogo.png"
            className="img-fluid mb-3"
            alt="Smallcase"
          />
          <p className="text-small text-muted">Thematic investment platform</p>
        </div>

        <div className="col-md-4 p-3">
          <img
            src="media/images/streakLogo.png"
            className="img-fluid mb-3"
            alt="Streak"
            style={{ height: "45px", width: "auto" }}
          />
          <p className="text-small text-muted">Algo & strategy platform</p>
        </div>

        <div className="col-md-4 p-3">
          <img
            src="media/images/sensibullLogo.svg"
            className="img-fluid mb-3"
            alt="sensibullLogo"
            style={{ height: "38px", width: "auto" }}
          />
          <p className="text-small text-muted">Options & trading platform</p>
        </div>
      </div>

      {/* Second row */}
      <div className="row mt-3">
        <div className="col-md-4 p-3">
          <img
            src="media/images/zerodhaFundhouse.png"
            className="img-fluid mb-3"
            alt="zerodhaFundhouse"
            style={{ height: "45px", width: "auto" }}
          />
          <p className="text-small text-muted">Thematic investment platform</p>
        </div>

        <div className="col-md-4 p-3">
          <img
            src="media/images/goldenpiLogo.png"
            className="img-fluid mb-3"
            alt="goldenpiLogo"
          />
          <p className="text-small text-muted">Thematic investment platform</p>
        </div>

        <div className="col-md-4 p-3">
          <img
            src="media/images/dittoLogo.png"
            className="img-fluid mb-3"
            alt="dittoLogo"
            style={{ height: "40px", width: "auto" }}
          />
          <p className="text-small text-muted">Thematic investment platform</p>
        </div>
        <button
          className="p-2 btn btn-primary fs-5 mb-5"
          style={{ width: "20%", margin: "0 auto" }}
        >
          Signup Now
        </button>
      </div>
    </div>
  );
}

export default Universe;

