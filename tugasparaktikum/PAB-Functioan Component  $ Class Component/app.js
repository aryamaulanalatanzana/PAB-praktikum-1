// Functional Component
const CounterFunctional = () => {
  const [count, setCount] = React.useState(0);

  const increment = () => setCount(count + 1);
  const decrement = () => {
    if (count > 0) setCount(count - 1);
  };
  const reset = () => setCount(0);

  return (
    <div>
      <h3>Halo! Ini versi Functional Component </h3>
      <p>
        {count === 0
          ? "Belum ada hitungan, silakan mulai dengan menekan tombol."
          : `Jumlah hitungan sekarang: ${count}`}
      </p>
      <button onClick={increment} style={{ margin: "5px", padding: "5px 10px" }}>
        Tambah +1
      </button>
      <button
        onClick={decrement}
        style={{ margin: "5px", padding: "5px 10px" }}
        disabled={count === 0}
      >
        Kurangi -1
      </button>
      <button onClick={reset} style={{ margin: "5px", padding: "5px 10px" }}>
        Reset 🔄
      </button>
    </div>
  );
};

// Class Component
class CounterClass extends React.Component {
  constructor(props) {
    super(props);
    this.state = { count: 0 };
  }

  increment = () => this.setState({ count: this.state.count + 1 });
  decrement = () => {
    if (this.state.count > 0) {
      this.setState({ count: this.state.count - 1 });
    }
  };
  reset = () => this.setState({ count: 0 });

  render() {
    return (
      <div>
        <h3>Hai! Ini versi Class Component </h3>
        <p>
          {this.state.count === 0
            ? "Belum ada hitungan, ayo coba klik tombol."
            : `Jumlah hitungan sekarang: ${this.state.count}`}
        </p>
        <button
          onClick={this.increment}
          style={{ margin: "5px", padding: "5px 10px" }}
        >
          Tambah +1
        </button>
        <button
          onClick={this.decrement}
          style={{ margin: "5px", padding: "5px 10px" }}
          disabled={this.state.count === 0}
        >
          Kurangi -1
        </button>
        <button
          onClick={this.reset}
          style={{ margin: "5px", padding: "5px 10px" }}
        >
          Reset 🔄
        </button>
      </div>
    );
  }
}

// Render berdasarkan pilihan
const root = ReactDOM.createRoot(document.getElementById("root"));
const select = document.getElementById("version-select");

function renderApp(value) {
  if (value === "functional") {
    root.render(<CounterFunctional />);
  } else {
    root.render(<CounterClass />);
  }
}

// default render
renderApp(select.value);
select.addEventListener("change", (e) => renderApp(e.target.value));
