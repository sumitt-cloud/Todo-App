function Item2() {
    let todoname = "STUDYING"
    let tododate = "date 02"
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

export default Item2;
