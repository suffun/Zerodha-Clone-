import React from 'react';
function Education() {
    return ( 
        <div className="container">
            <div className="row mt-5">
                <div className="col-6">
                    <img src="media/images/education.svg" style={{width:"70%"}}/>
                </div>
                <div className="col">
                    <h1 className="mb-3 fs-2">Free and open Market education</h1>
                    <p>
                       varsity, the largest online stock market education book in the world covering everything from the basic to advance trading
                    </p>
                    <a href="" style={{ textDecoration: "none" }}>Versity <i class="fa fa-long-arrow-right" aria-hidden="true"></i>
                    </a>

                    <p className="mt-5">
                      Trading Q&A the most active trading and  investment community in india for all your your market related 
                    </p >
                    <a href="" style={{ textDecoration: "none" }}>Trading Q&A <i class="fa fa-long-arrow-right" aria-hidden="true"></i>
                    </a>
                </div>
            </div>
        </div>
     );
}

export default Education;