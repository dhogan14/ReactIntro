import React from "react";

const BillInfo = ({ bill }) => {
    if(bill.length === 0) {
    }
    else {
        return (
            <div>
              <h2>Bill</h2>
              <p>Registration: {bill.vehicleReg}</p>
              <p>Time In: {bill.timeIn}</p>
              <p>Time Out: {bill.timeOut}</p>
              <p>Amount: {bill.vehicleCharge}</p>
            </div>
        )
    }
}

export default BillInfo;