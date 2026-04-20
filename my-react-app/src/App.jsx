import React, { useState, useEffect } from 'react';
import Table from "./Reuseables/Table";
import { getOverview, getSummary, parkCar, getBill } from "./services/carParkService";
import BillInfo from './billInfo';

const App = () => {
  const theadData = ["Registration", "Time Spent"];
  const [overview, setOverview] = useState([]);
  const [summary, setSummary] = useState([]);
  const [refresh, setRefresh] = useState(false);
  const [vehicleReg, setRegistration] = useState("");
  const [vehicleType, setType] = useState("");
  const [billReg, setBillRegistration] = useState("");
  const [bill, setBill] = useState([]);
  const [billFound, setBillFound] = useState(false);

  useEffect(() => {
      getOverview().then((json) => {
          setOverview(json);
      });
      getSummary().then((json) => {
          setSummary(json);
      });
  }, [refresh]); 

  const handleAdd = (event) => {
    event.preventDefault();
    const carInfo = {
      vehicleReg,
      vehicleType
    }
    parkCar(carInfo).then(() => {
      setRefresh(!refresh);
      setRegistration("");
      setType("");
    });
  }

  const handleRemove = (event) => {
    event.preventDefault();
    getBill(billReg).then((json) => {
      setRefresh(!refresh);
      setBillRegistration("");
      console.log("bill response: ", json.body);
      setBill(json.body);
      setBillFound(true);
    });
  }

  return (
      <div>
          <h1>Hello World</h1>
          <p>Available Spaces: {overview.availableSpaces}  Occupied Spaces: {overview.occupiedSpaces}</p>
          <form onSubmit={handleAdd}>
            Registration: 
            <input
              required
              type="text"
              onChange={(event) => setRegistration(event.target.value)}
              value={vehicleReg}
            />
            Type:
            <input
              required
              type="number"
              step="1"
              onChange={(event) => {
                const inputValue = event.target.value;
                if (/^[0-4]$/.test(inputValue)) {
                  setType(event.target.value)
                }
              }}
              value={vehicleType}
            />
            <button type="submit">Park</button>
          </form>
          <Table theadData={theadData} tbodyData={summary} />
          <form onSubmit={handleRemove}>
            Registration: 
            <input
              required
              type="text"
              onChange={(event) => setBillRegistration(event.target.value)}
              value={billReg}
            />
            <button type="submit">Remove</button>
          </form>
          <BillInfo bill={bill} />
        </div>
      );
    }

export default App;