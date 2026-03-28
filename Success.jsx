import Card from "../components/Card";

function Success({ data, goToHistory }) {

  const save = () => {
    const old = JSON.parse(localStorage.getItem("events")) || [];
    old.push(data);
    localStorage.setItem("events", JSON.stringify(old));
  };

  return (
    <Card>
      <h2>Success 🎉</h2>
      <button onClick={() => {
        save();
        goToHistory();
      }}>
        View History
      </button>
    </Card>
  );
}

export default Success;