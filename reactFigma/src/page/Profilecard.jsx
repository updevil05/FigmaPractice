import ProfileFooter from "./Profilefooter";
import ProfileImage from "./ProfileImage"
import ProfileContent from "./Profilecontent"
export default function Profilecard(){
    return (
    <div className="container">
        <div className="profile-card">
            <ProfileImage src={"https://picsum.photos/400/250"} alt={"img"}/>
            <ProfileContent/>
            <ProfileFooter/>
        </div>
    </div>
    )
}