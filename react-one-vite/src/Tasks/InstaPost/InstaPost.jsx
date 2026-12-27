import React,{useState} from 'react'
import "./instaPost.css"
export default function MyUseStateEx(props) {

    let [like, setLike]=useState("🤍")
    let [count,setCount]=useState(142)
    let handleLike=()=>{
        setLike(like === "🤍" ? "❤️" : "🤍")
        setCount(like === "🤍" ? count+1:count-1)
    }
  return (
    <div className="card">
      <div className="bar">
        <img src={props.profileImage}></img>
        <span>{props.username}</span>
        <span className="options">•••</span>
      </div>
      <div className="image">
          <img src={props.postImage} alt="Biryani" />
      </div>
      <div className="content" >
        <div className="actions">
          <div className="left-actions">
            <span onClick={handleLike}>{like}</span>
            <div>{count}</div>
            <span title="Comment">💬</span>
            <span title="Repost">🔁</span>
            <span title="Share">➤</span>
          </div>
          <span className="save" title="Save">🔖</span>
        </div>
        <p><span>{props.username} </span>{props.caption}</p>
        <p className="time">2 HOURS AGO</p>
      </div>
    </div>
  )
}
