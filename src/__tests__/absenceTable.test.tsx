import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest'
import { render, screen } from "@testing-library/react";
import { AbsenceTable } from '../components/AbsenceTable';
import { absence } from '../lib/types';


describe('Absence Table', () => {
    const mockAbsences: absence[] = [
        {
            "id": 0,
            "startDate": "2020-12-31T03:08:19.146Z",
            "days": 18,
            "absenceType": "ANNUAL_LEAVE",
            "employee": {
                "firstName": "Jabez",
                "lastName": "Nasser",
                "id": "6ebff517-f398-4d23-9ed3-a0f14bfa3858"
            },
            "approved": true
        },
        {
            "id": 1,
            "startDate": "2022-01-01T13:12:13.562Z",
            "days": 14,
            "absenceType": "ANNUAL_LEAVE",
            "employee": {
                "firstName": "Jabez",
                "lastName": "Nasser",
                "id": "24a9352b-cf35-4e00-b4c9-403546d7bea8"
            },
            "approved": true
        },
        {
            "id": 2,
            "startDate": "2023-05-08T07:46:20.745Z",
            "days": 1,
            "absenceType": "ANNUAL_LEAVE",
            "employee": {
                "firstName": "Jabez",
                "lastName": "Nasser",
                "id": "24a9352b-cf35-4e00-b4c9-403546d7bea8"
            },
            "approved": false
        },
    ]

    //Mock conflicts fetch to prevent errors
    beforeEach(() => {
        global.fetch = vi.fn(() =>
        Promise.resolve({
            ok: true,
            json: () => Promise.resolve({ conflicts: false }),
        } as Response)
        );
    });

    afterEach(() => {
        vi.restoreAllMocks();
    });

    test('Row Render', async () => {

        render(<AbsenceTable data={mockAbsences} />);

        expect(await screen.getByTestId('table-row-0')).toBeInTheDocument();
        expect(await screen.getByTestId('table-row-1')).toBeInTheDocument();
        expect(await screen.getByTestId('table-row-2')).toBeInTheDocument();
    })

    test('Name formatting', async () => {
        render(<AbsenceTable data={mockAbsences} />);

        expect(await screen.getAllByTestId('Jabez Nasser')).toHaveLength(3);
    })
})