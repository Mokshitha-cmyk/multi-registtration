import Card from "../components/Card";

function Step4({ data, next, back }) {
  return (
    <Card>
      <h2>Review</h2>

      <p>{data.event}</p>
      <p>{data.date}</p>
      <p>{data.time}</p>
      <p>{data.location}</p>
      <p>₹{data.cost}</p>

      <button onClick={back}>Back</button>
      <button onClick={next}>Confirm</button>
    </Card>
  );
}
export default Step4;