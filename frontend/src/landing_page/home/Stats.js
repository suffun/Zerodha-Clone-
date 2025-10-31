import React from 'react';
function Stats() {
    return (
        <div className="container p-3">
            <div className= "row p-5">
                <div className="col-6 p-5">
                    <h1 className="fs-2 mb-5">Trust with confidence</h1>
                    <h2 className="fs-4">Customer-first always</h2>
                    <p className="text-muted">
                        Every feature and service is designed with users in mind — ensuring simplicity, safety, and an exceptional trading experience.
                    </p>
                    <h2 className="fs-4">Technology That Empowers</h2>
                    <p className="text-muted">
                        With modern platforms like Kite and Console, Zerodha combines innovation and speed to make trading smarter and more efficient.
                    </p>
                    <h2 className="fs-4">Investing Made Simple</h2>
                    <p className="text-muted">
                        Whether you're a beginner or a pro, Zerodha's intuitive design and zero-commission structure make investing easy and accessible for everyone.
                    </p>
                    <h2 className="fs-4">Simple. Smart. Affordable.</h2>
                    <p className="text-muted">
                        With zero hidden charges and an easy interface, Zerodha makes investing simpler and more rewarding.
                    </p>
                </div>
                <div className="col-6 p-5">
                    <img src="media/images/ecosystem.png" style = {{width :"90%"}} />
                    <div className = "text-center p-5" >
                        <a href="" className = "mx-5" style = {{textDecoration : "none"}}>explore our product <i class="fa fa-long-arrow-right" aria-hidden="true"></i>
                        </a>
                        <a href="" style = {{textDecoration : "none"}}>trykite demo <i class="fa fa-long-arrow-right" aria-hidden="true"></i>
                        </a>
                    </div>
                </div>
                
            </div>

        </div>
    );
}

export default Stats;