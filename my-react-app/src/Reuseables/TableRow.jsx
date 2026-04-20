import React from "react";

const TableRow = ({ data }) => {
    return (
        <tr>
            <td key={data.vehicleReg}>{data.vehicleReg}</td>
            <td key={data.timeSpent}>{data.timeSpent}</td>
        </tr>
    );
};

export default TableRow;