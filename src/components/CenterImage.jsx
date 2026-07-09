import React from 'react'

const CenterImage = () => {
  return (
    <div className="section1">
        <div className="sectiontop">
            <div className="mainheading">
            <h1>Unleash Your Inner Champion Today <br /> All in One Place</h1>
        </div>
    <div className="innerline">
        <p>join the best sports community in the city and take your game to the next level. <br /> Book your court now and experience the thrill of victory!</p>
    </div>
    <div className="btnsection1">
        <button className="booknow">Start Your Own Journey</button>
    </div>
        </div>
    <div className="sectionbottom">
        <div className="sectionBottomleft">
            <p>Train with Proffessionals. <br />Get The Real Results</p>
            <div className="avatar-capsule">
                <div className="avatar-wrapper">
                    <img src="https://randomuser.me/api/portraits/men/1.jpg" alt="User 1" />
                </div>
                
                <div className="avatar-wrapper">
                    <img src="https://randomuser.me/api/portraits/women/2.jpg" alt="User 2" />
                </div>
                
                <div className="avatar-wrapper">
                    <img src="https://randomuser.me/api/portraits/men/3.jpg" alt="User 3" />
                </div>
            </div>
        </div>
        <div className="sectionBottomright">
            <a href="">Facebook↗</a>
            <a href="">Twitter↗</a>
            <a href="">Instagram↗</a>
        </div>
    </div>
    </div>

  );
}

export default CenterImage
