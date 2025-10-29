import './reservation.css'
import topbar from '../images/menu.png'
import { useEffect, useState } from 'react'
import axios from 'axios';
import { Navigate, useNavigate } from 'react-router-dom';


function Reservation() {

  const [Data, setData] = useState([]);
  async function apicall() {
    const responese = await axios.get("http://localhost:3000/dumydata");
    setData(responese.data)
  }
  useEffect(() => {
    apicall();
  }, [])

  const [currentpage, setCurrentpage] = useState(1)
  // eslint-disable-next-line no-unused-vars
  const [postperpage, setPostperpage] = useState(8)

  const indexoflastdata = currentpage * postperpage;
  const indexoffirstdata = indexoflastdata - postperpage;

  const currentavailabledata = Data.slice(indexoffirstdata, indexoflastdata)

  const paginate = (page) => setCurrentpage(page)

  const navigate = useNavigate();
  return (

    <div className='ReservationList'>
      <div className="topbar">
        <img src={topbar} alt="menu" />
      </div>

      <div className="res-list-box">
        <h4>Reservation List</h4>
        <div className="search">
          <button onClick={() => { navigate("/add") }}>+Add</button>
          <input type="text" placeholder='Search' />
        </div>

        <div className="usertabledata">
          <table >
            <thead >
              <tr>
                <th>#</th>
                <th>Reservation No</th>
                <th>Name</th>
                <th>Contect No</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {currentavailabledata.map((data) => (
                <tr key={data.id}>
                  <td>{data.id}</td>
                  <td>{data.ReservationNo}</td>
                  <td>{data.Name}</td>
                  <td>{data.ContactNo}</td>
                  <td className='action-buttons'>
                    <button className="edit">✎</button>
                    <button className="delete">🗑</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="nav-buttons">
          {currentpage > 1 && (
            <button
              className="nav-btn prev"
              onClick={() => paginate(currentpage - 1)}>
              <span className="arrow">←</span> Previous
            </button>
          )}

          {indexoflastdata < Data.length && (
            <button
              className="nav-btn next"
              onClick={() => paginate(currentpage + 1)}>
              Next <span className="arrow">→</span>
            </button>
          )}
        </div>
      </div>

    </div>
  )
}

export default Reservation