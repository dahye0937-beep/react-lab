const Profile = ({name, job})=>{
    return(
        <div className="profile.card">
            <h3>{name}</h3>
            <p>{job}</p>
        </div>
    )
}
export default Profile;