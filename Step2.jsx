import Card from "../components/Card";

function Step2({ data, setData, next, back }) {
  return (
    <Card>
      <h2>Date & Time</h2>

      <input type="date" onChange={(e) => setData({ ...data, date: e.target.value })} />
      <input type="time" onChange={(e) => setData({ ...data, time: e.target.value })} />

      <button onClick={back}>Back</button>
      <button onClick={next}>Next</button>
    </Card>
  );
}
export default Step2;