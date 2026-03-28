import Card from "../components/Card";

const prices = {
  Birthday: 5000,
  Wedding: 50000,
  Party: 10000
};

function Step1({ data, setData, next }) {
  const handleChange = (e) => {
    const event = e.target.value;
    setData({ ...data, event, cost: prices[event] });
  };

  return (
    <Card>
      <h2>Select Event</h2>

      <select onChange={handleChange}>
        <option>Select</option>
        <option>Birthday</option>
        <option>Wedding</option>
        <option>Party</option>
      </select>

      {data.cost && <p>Cost: ₹{data.cost}</p>}

      <button onClick={next}>Next</button>
    </Card>
  );
}
export default Step1;