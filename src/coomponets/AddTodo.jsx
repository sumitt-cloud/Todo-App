function Addtodo(){
    return
    <div className="row kg-row">
        <div className="col-6">
          <input type="text" placeholder="Enter Todo"></input>
        </div>
        <div className="col-4">
          <input type="date" />
        </div>
        <div className="col-2">
          <button type="button" className="btn btn-success kg-button">
            ADD
          </button>
        </div>
    </div>
}
export default Addtodo