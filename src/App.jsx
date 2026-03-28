import AddTodo from "./coomponets/AddTodo";
import AppName from "./coomponets/Appname";
import Item1 from "./coomponets/item1";
import Item2 from "./coomponets/item2";
import "./app.css";

function App() {
  return (
    <div className="Todo_container">
      <AppName />
      <AddTodo />

      <div className="items-container">
        <Item1 />
        <Item2 />
      </div>
    </div>
  );
}

export default App;
