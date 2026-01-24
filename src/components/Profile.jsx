function Profile() {
  const age = 25;
  const location = "Asaba";
  const status = "Sucess";

  return (
    <div className="profile">
      <h2>I am {age} years old</h2>
      <p>I live in {location}</p>
      <p className="status">This is a {status} message</p>
    </div>
  );
}

export default Profile;
