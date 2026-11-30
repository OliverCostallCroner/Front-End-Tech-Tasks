import { useMemo, useState } from "react";
import { absence } from "../../lib/types";
import { AbsenceRow } from "./AbsenceRow";
import { StringCompare } from "../../lib/utils/stringCompare";
import { AddDays } from "../../lib/utils/addDays";

export const AbsenceTable = ({data} : {data : absence[]}) => {
    const [sortBy, setSortBy] = useState("");
    const [filterName, setFilterName] = useState("");

    const sortedData = useMemo(() => {
        const dataCopy = [...data].filter((item) => filterName == "" || filterName == item.employee.firstName + " " + item.employee.lastName)

        if(sortBy == "employeeName"){
            return dataCopy.sort((a,b) => StringCompare(a.employee.firstName, b.employee.firstName))
        }
        if(sortBy == "startDate"){
            return dataCopy.sort((a,b) => new Date(a.startDate).valueOf() -  new Date(b.startDate).valueOf())
        }
        if(sortBy == "endDate"){
            return dataCopy.sort((a,b) => AddDays(new Date(a.startDate), a.days).valueOf() - AddDays(new Date(b.startDate), b.days).valueOf())
        }
        if(sortBy == "absenceType"){
            return dataCopy.sort((a,b) => StringCompare(a.absenceType, b.absenceType))
        }
        else{
            return dataCopy
        }
    }, [data, sortBy, filterName])

    return(
        <table className="absence-table">
            <thead>
                <tr>
                    <th>Employee <button onClick={() => setSortBy("employeeName")}>Sort</button></th>
                    <th>Start Date <button onClick={() => setSortBy("startDate")}>Sort</button></th>
                    <th>End Date <button onClick={() => setSortBy("endDate")}>Sort</button></th>
                    <th>Absence Type <button onClick={() => setSortBy("absenceType")}>Sort</button></th>
                    <th>Status</th>
                    <th>Conflict</th>
                </tr>
            </thead>
            <tbody>
                {sortedData.map((absence) => (
                    <AbsenceRow absence={absence} setFilterName={setFilterName} key={`absence-${absence.id}`}/>
                ))}
            </tbody>
            { filterName != "" && <button onClick={() => setFilterName("")} title="Clear Employee Filter">Clear Filter</button>}
        </table>
    )
}