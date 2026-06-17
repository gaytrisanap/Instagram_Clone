import React from 'react'
import './middleSide.css';
import story from '../story.json';
import Post from './Post/post';
import instagramLogo from '../assets/instagramLogo.png';
import tejal from "../assets/tejal.jpeg";

const MiddleSide = () => {
    const storys = story.story;
    return (
        <div className="middleHomeSide">
            <div className="mobileTopBar">
                <div className="instalogo">
                    <img className='instalogoMobile' src={instagramLogo}/>
                </div>
            </div>
            <div className="storyBlock">
                {
                    storys?.map((item, index) => {
                        return (
                            <div className="storyParticular">
                                <div className="imgDiv">
                                    <img className='statusImg' src={item.img} />
                                </div>
                                <div className="profileName">{item.name}</div>
                            </div>

                        );
                    })
                }
            </div>
            <div className="postSection">
            <Post/>
            
            </div>
        </div>
    )
}

export default MiddleSide