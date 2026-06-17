import React, { useState } from 'react'
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import FavoriteIcon from '@mui/icons-material/Favorite';
import ModeCommentOutlinedIcon from '@mui/icons-material/ModeCommentOutlined';
import SendOutlinedIcon from '@mui/icons-material/SendOutlined';
import BookmarkBorderOutlinedIcon from '@mui/icons-material/BookmarkBorderOutlined';

const Post = () => {

    const [like, setLike] = useState(false);

    const handleLike = () => {
        setLike(!like);
    };

    return (
        <div className="post">

            <div className="postInfo">
                <img className='postInfoImg' src='https://i.pinimg.com/736x/c9/70/df/c970dfaf7eebcc5ac9ac13cec59dd259.jpg' alt='xyz' />
                <div className="postInfoUsername">Shineygirl</div>
                <div className="timingInfo">. 36 min</div>
            </div>

            <div className="postImg">
                <img className='postImage' src='https://i.pinimg.com/736x/b0/ed/05/b0ed057b0a6ff234af7bc498a91edc42.jpg' alt="post"/>
            </div>

            <div className="iconsBlock">

                <div className="leftIcon">

                    <div onClick={handleLike}>
                        {like ?
                            <FavoriteIcon sx={{ fontSize: "25px", color: "red" }} />
                            :
                            <FavoriteBorderIcon sx={{ fontSize: "25px" }} />
                        }
                    </div>

                    <ModeCommentOutlinedIcon sx={{ fontSize: "25px" }} />
                    <SendOutlinedIcon sx={{ fontSize: "25px" }} />

                </div>

                <div>
                    <BookmarkBorderOutlinedIcon sx={{ fontSize: "25px" }} />
                </div>

            </div>

            <div className="likeSection">
                <div className="imagesLike">
                    <img className='likeImg' src='https://i.pinimg.com/736x/c9/70/df/c970dfaf7eebcc5ac9ac13cec59dd259.jpg' alt="user"/>
                    <img className='likeImg2' src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRQqsaBK2hz-19t1HQnwjqPxgADLONZdFH3fg&s' alt="user"/>
                </div>

                <div className="noOfLikes">
                    {like ? "227 Likes" : "226 Likes"}
                </div>
            </div>

            <div className="postAbout">
                <div className="postAboutName">Gayatri</div>
                <div className="infoComment">Capture the moments.</div>
            </div>

            <div className="noOfComment">View All 115 Comments</div>
            <div className="addComment">Add a Comments....</div>

        </div>
    )
}

export default Post