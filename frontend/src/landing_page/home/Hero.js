import React from 'react';
function Hero() {
    return ( 
        <div className = "conatainer p-5 mb-5">
            <div className ="row text-center">
                <img src="media/images/homehero.png" alt="hero image"  className= "mb-5"/>
                <h1 classnmae="mt-5">Invest in everything</h1>
                <p>Online platform to invest in Stocks,mutual fund and more</p>
                <button className="p-3 btn btn-primary fs-5 mb-5" style ={{width : "18%", margin:"0 auto"}}>Signup Now</button>

            </div>

        </div>
     );
}

export default Hero;