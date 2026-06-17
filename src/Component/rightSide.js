import React from 'react'
import './rightSide.css';
import suggest from  '../assets/&&.jpeg';
const RightSide = () => {
    return (
        <div className="rightSideHome">
            <div className="topProfileRight">

                <div className="leftRightProfile">
                    <div className="imgDivRightSide">
                        <img className='imgRightSideProfile' src={suggest} />
                    </div>
                    <div className="userNameBlock">
                        <div className="userNameRightSide">gaytri_2003</div>
                        <div className="userFullName">Gayatri Sanap</div>
                    </div>
                </div>
                <div className="switchBtn">Switch</div>
            </div>
            <div className="bottomRightSide">
                <div className="suggestedBlock">
                    <div className="suggestedForYou">Suggested for you</div>
                    <div className="seeAll">See All</div>
                </div>
           

            <div className="followBlockRightSide">
                <div className="topProfileRightBottomProfile">

                    <div className="leftRightProfile">
                        <div className="imgDivRightSide">
                            <img className='imgRightSideProfile' src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZC3v4wxMVoBCUwLXfXi5rqIgwFcIzovkLZg&s' />
                        </div>
                        <div className="userNameBlock">
                            <div className="userNameRightSide">deva_bhai</div>
                            <div className="userFullName">New to Instagram</div>
                        </div>
                    </div>
                    <div className="switchBtn">Follow</div>
                </div>

                 <div className="followBlockRightSide">
                <div className="topProfileRightBottomProfile">

                    <div className="leftRightProfile">
                        <div className="imgDivRightSide">
                            <img className='imgRightSideProfile' src='https://i.pinimg.com/736x/c9/98/4f/c9984f8d613925cd6b54916ec7f23019.jpg' />
                        </div>
                        <div className="userNameBlock">
                            <div className="userNameRightSide">kirti_sharma</div>
                            <div className="userFullName">New to Instagram</div>
                        </div>
                    </div>
                    <div className="switchBtn">Follow</div>
                </div>

  <div className="followBlockRightSide">
                <div className="topProfileRightBottomProfile">

                    <div className="leftRightProfile">
                        <div className="imgDivRightSide">
                            <img className='imgRightSideProfile' src='https://media.istockphoto.com/id/1163505387/photo/portrait-of-a-beautiful-indian-girl.jpg?s=170667a&w=0&k=20&c=dJTfeqDNcystjGGOVsSOrTc5vg--RuRwmTKZJs5pVHc=' />
                        </div>
                        <div className="userNameBlock">
                            <div className="userNameRightSide">shrisha_2000</div>
                            <div className="userFullName">New to Instagram</div>
                        </div>
                    </div>
                    <div className="switchBtn">Follow</div>
                </div>
                </div>
                </div>
                
            </div>
</div>
        </div>
    )
}

export default RightSide