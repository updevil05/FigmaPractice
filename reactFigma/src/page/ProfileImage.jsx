export default function ProfileImage({src,alt}){
    return (
        <div className="profile-image">
            <img src={src} alt={alt}/>
        </div>
    )
}