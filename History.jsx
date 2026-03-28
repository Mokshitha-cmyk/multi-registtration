import Card from "../components/Card";

function History() {
  const data = JSON.parse(localStorage.getItem("events")) || [];

  return (
    <Card>
      <h2>History</h2>

      {data.map((item, i) => (
        <div key={i}>
          <p>{item.event} - ₹{item.cost}</p>
          <p>{item.date} | {item.time}</p>
          <p>{item.location}</p>
          <hr />
        </div>
      ))}
    </Card>
  );
}

export default History;