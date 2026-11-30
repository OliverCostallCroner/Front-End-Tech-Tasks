import { Dispatch, SetStateAction, useEffect, useState } from "react";
import { absence } from "../../../lib/types"
import { FormatDate } from "../../../lib/utils/formatDate"
import { AddDays } from "../../../lib/utils/addDays";

export const AbsenceRow = ({absence, setFilterName} : {absence : absence, setFilterName: Dispatch<SetStateAction<string>>}) => {
    const [conflict, setConflict] = useState<boolean>(false);
    const startDate = new Date(absence.startDate);
    const endDate = AddDays(startDate, absence.days)

    useEffect(() => {
            fetch(`/api/conflict/${absence.id}`)
            .then((res) => res.json())
            .then((data) => {
                setConflict(data.conflicts);
            })
    },[])
    
    return(
        <tr key={`absence-${absence.id}`} className={conflict ? "conflict" : ""} data-testid={`table-row-${absence.id}`}>
            <td>
                <button 
                    onClick={() => setFilterName(absence.employee.id)} 
                    className="employee-filter-button"
                    title="Filter to this employee"
                    data-testid = {absence.employee.firstName + " " + absence.employee.lastName}
                >
                    {absence.employee.firstName + " " + absence.employee.lastName}
                </button>
            </td>
            <td>{FormatDate(startDate)}</td>
            <td>{FormatDate(endDate)}</td>
            <td>{absence.absenceType}</td>
            <td>{absence.approved ? "Approved" : "Pending Approval"}</td>
            <td>{conflict ? "Conflicted" : "No conflict"}</td>
        </tr>
    )
}