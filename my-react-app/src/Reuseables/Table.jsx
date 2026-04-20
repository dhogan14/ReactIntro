import React from "react";
import TableRow from "./TableRow";
import TableHeadItem from "./TableHead";

const Table = ({ theadData, tbodyData, customClass }) => {
    return (
        <table className={customClass}>
            <thead>
                <tr>
                    {theadData.map((h) => {
                        return <TableHeadItem key={h} item={h} />;
                    })}
                </tr>
            </thead>
            <tbody>
                {Object.values(tbodyData).map((item) => {
                    return <TableRow key={item.timeSpent} data={item} />;
                })}
            </tbody>
        </table>
    );
};

export default Table;