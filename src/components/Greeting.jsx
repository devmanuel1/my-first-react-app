function Greeting() {
  const name = "Emmanuel";
  const year = new Date().getFullYear();

  return (
    <div className="greeting">
      <p className="welcome">Welcome {name}</p>
      <p>The year is {year} </p>
    </div>
  );
}

export default Greeting;
