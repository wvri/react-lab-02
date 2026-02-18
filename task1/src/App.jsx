import FragmentLayout from "./components/FragmentLayout";
import ItemList from "./components/ItemList";
import CombinedFragmentList from "./components/CombinedFragmentList";
import "./App.css";

export default function App() {
  return (
    <div className="app">
      <div className="wrapper">
        <h1 className="mainTitle">Lab 2.1 — Fragments & Lists</h1>

        <div className="cards">
          <div className="glass">
            <h2>Fragment Layout</h2>
            <FragmentLayout />
          </div>

          <div className="glass">
            <h2>Item List</h2>
            <ItemList />
          </div>

          <div className="glass wide">
            <h2>Combined List</h2>
            <CombinedFragmentList />
          </div>
        </div>
      </div>
    </div>
  );
}
