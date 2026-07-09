import React from 'react'

const sectiontwo = () => {
  return (
    <div className="section2">
      <div className="section2top">
        <h2>About Horizon</h2>
        <h1>At Horizon, we don't just play tennis - we live it. Since 2021,<br />
            our club has been a home for players of all levels, from eager <br />
            beginners to seasoned pros.</h1>
      </div>
      <div className="section2center">
        <div className="section2centerleft">
          <div className="logo"><img src="logosection2.png" alt="" /></div>
          <h1>Professional hard courts
              with tournament-grade
              lighting & climate control -
              play in perfect conditions,
              in any season.
          </h1>
          <div className="toggle-wrapper">
            {/* Switch container */}
            <label className="toggle-switch">
              {/* Asli checkbox ko hide karenge, par click isi par hoga */}
              <input type="checkbox" defaultChecked />
              {/* Ye hamara custom slider (track) banega */}
              <span className="toggle-slider"></span>
            </label>
            
            {/* Right side ka text */}
            <span className="toggle-text">Game Mode</span>
          </div>
        </div>
        <div className="section2centercenter">
          <h2>Private & Group Lessions</h2>
        </div>
        <div className="section2centerright">
          <h1>100+</h1>
          <h4>Pro Coaches</h4>
          <p>Certified Professionals ready to boost your <br /> game from first serve to tournament level</p>
          <img src="section2rightimage.png" alt="" />
        </div>
      </div>
      <div className="section2bottom">
        <h1>A few more facts about us in numbers</h1>
        <div className="section2bottomdiv">
          <div className="section2bottomelement"><h1>12,000+</h1><p>Hours of Play annually</p></div>
          <div className="section2bottomelement"><h1>89%</h1><p>Player Retention Rate</p></div>
          <div className="section2bottomelement"><h1>1,200+</h1><p>Active Members</p></div>
          <div className="section2bottomelement"><h1>125+</h1><p>Annual Tournaments</p></div>
        </div>
        <div className="endline"></div>
      </div>

    </div>
  )
}

export default sectiontwo
