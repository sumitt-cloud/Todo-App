function Item1() {
    let todoname = "buying"
    let tododate = "date 01"
  return;
  <div className="container">
    <div className="row2 kg-row">
      <div className="col-6">{todoname}</div>
      <div className="col-4">{tododate}</div>
      <div className="col-2">
        <button type="button" className="btn btn-danger kg-button">
          DELETE
        </button>
      </div>
    </div>
  </div>;
}

export default Item1;
