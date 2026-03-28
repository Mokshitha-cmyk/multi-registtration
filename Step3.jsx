import Card from "../components/Card";

function Step3({ data, setData, next, back }) {
  return (
    <Card>
      <h2>Location</h2>

      <input onChange={(e) => setData({ ...data, location: e.target.value })} />

      <button onClick={back}>Back</button>
      <button onClick={next}>Next</button>
    </Card>
  );
}
export default Step3;