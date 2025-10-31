import React from 'react';
function Pricing() {
    return (
        <div className="container">
            <div className="row">
                <div className="col-4">
                    <h1 className="mb-3 fs-2">Unbeatable pricing</h1>
                    <p>
                        We pioneered the concept of discount broking and brought complete price transparency to India's trading landscape — offering flat fees, no hidden charges, and total trust.
                    </p>
                    <a href="" style={{ textDecoration: "none" }}>See Pricing <i class="fa fa-long-arrow-right" aria-hidden="true"></i>
                    </a>

                </div>
                <div className="col-2"> </div>
                <div className="col-6">
                    <div className="row">
                        <div className="col border p-2 text-center">
                            <h1 className="mb-3"> <i class="fa fa-inr" style={{fontSize:" 85%"}} aria-hidden="true"></i>0</h1>
                            <p>Free equity delivery and <br></br>direct mutual funds </p>
                        </div>

                        <div className="col border p-2 text-center">
                            <h1 className="mb-3"><i class="fa fa-inr" style={{fontSize:" 85%"}} aria-hidden="true"></i>
20</h1>
                            <p>Intraday and F&O </p>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    );
}

export default Pricing;