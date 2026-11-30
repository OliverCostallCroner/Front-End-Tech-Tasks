import { useEffect, useState } from "react";
import { absence } from "../../lib/types";
import { AbsenceRow } from "./AbsenceRow";
import { StringCompare } from "../../lib/utils/stringCompare";

export const AbsenceTable = ({data} : {data : absence[]}) => {
    const [sortedData, setSortedData] = useState<absence[]>([]);
    const [sortBy, setSortBy] = useState("");

    useEffect(() => {
        setSortedData([...data])
    },[data])

    useEffect(() => {
        if(sortBy == "employeeName"){
            setSortedData([...data.sort((a,b) => StringCompare(a.employee.firstName, b.employee.firstName))])
        }
        if(sortBy == "absenceType"){
            setSortedData([...data.sort((a,b) => StringCompare(a.absenceType, b.absenceType))])
        }
    },[sortBy])

    return(
        <table className="absence-table">
            <thead>
                <tr>
                    <th>Employee <button onClick={() => setSortBy("employeeName")}>Sort</button></th>
                    <th>Start Date</th>
                    <th>End Date</th>
                    <th>Absence Type <button onClick={() => setSortBy("absenceType")}>Sort</button></th>
                    <th>Status</th>
                    <th>Conflict</th>
                </tr>
            </thead>
            <tbody>
                {sortedData.map((absence) => (
                    <AbsenceRow absence={absence} key={`absence-${absence.id}`}/>
                ))}
            </tbody>
        </table>
    )
}