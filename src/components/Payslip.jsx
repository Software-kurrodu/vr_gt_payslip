import React, { useState } from "react";
import logo from "../assets/VRGT_Logo.png";
import { employeesInfo } from "./Employees";
export default function Payslip() {

    const [selectedYear, setSelectedYear] = useState();
    const [selectedMonth, setSelectedMonth] = useState();

    const [selectedEmpID, setSelectedEmpId] = useState()
    const [selectDocumentType, setSelectDocumentType] = useState()


 const employeeIDs = employeesInfo.map(employee => employee.employeeId);

    const startYear = 1987;
    const currentYear = new Date().getFullYear();

    // year section
    const years = [];
    for (let year = startYear; year <= currentYear; year++) {
        years.push(year);
    }


    // month section
    const today = new Date();
    const currentMonth = today.getMonth();
    const currentDate = today.getDate();

    const lastCreditedMonth =
        currentDate >= 2 ? currentMonth : currentMonth;


    const months = Array.from(
        { length: selectedYear < currentYear ? lastCreditedMonth + 12 : lastCreditedMonth },
        (_, i) =>
            new Date(0, i).toLocaleString("default", { month: "long" })
    );



    return (
        <div className="w-full h-full py-6 flex overflow-none flex-col gap-6">
            <HeaderSection selectDocumentType={selectDocumentType} setSelectDocumentType={setSelectDocumentType} />

            <div className="grid grid-cols-4 gap-2 capitalize overflow-auto h-full p-4">
                <PayslipDocument />
                <PayslipFormSection
                    employeeIDs={employeeIDs}
                    selectedEmpID={selectedEmpID}
                    setSelectedEmpId={setSelectedEmpId}
                    years={years.reverse()}
                    selectedYear={selectedYear}
                    setSelectedYear={setSelectedYear}
                    months={months}
                    selectedMonth={selectedMonth}
                    setSelectedMonth={setSelectedMonth}

                />
            </div>
        </div>
    );
}


function HeaderSection({selectDocumentType, setSelectDocumentType}) {
    const documentType = ["payslip", "offer letter"]

    return (
        <div className="flex flex-row justify-between shadow-lg p-4 px-10">

            <div className="w-fit text-blue-700 capitalize font-semibold flex flex-row gap-3 items-center">
               <img
          src={logo}
          alt="Logo"
          className="w-18 h-12 bg-none bg-opacity-10 rounded-full"
        />
                Welcome, V R Global technology</div>
            <div className=" capitalize text-center flex-center w-fit font-semibold ">
                <label htmlFor="documentType" className="w-[50px]">Document Type: </label>
                <select id="documentType"
                    value={selectDocumentType}
                    onChange={(e) => setSelectDocumentType(e.target.value)} name="documentType"
                    className="w-[150px] capitalize border-none outline-none bg-gray-100 p-1 rounded-md"
                >
                    {documentType.map((documentType, index) => (
                        <option key={index} value={documentType}>
                            {documentType}
                        </option>
                    ))}
                </select>
            </div>
            {/* <div className="capitalize cursor-pointer w-fit h-fit hover:scale-1.2 hover:font-semibold">new</div> */}
        </div>
    )
}

function PayslipDocument() {
    return (
        <div className="col-span-3 border-2 border-slate-300 rounded-lg p-4 bg-white">view payslip</div>

    )
}


function PayslipFormSection({employeeIDs, selectedEmpID, setSelectedEmpId, years, selectedYear, setSelectedYear, months, selectedMonth, setSelectedMonth}) {
  return(
      <div className="p-4 flex flex-col col-span-1 gap-4 text-sm max-h-[300px] overflow-auto">

        <EmployeeIdSection employeeIDs={employeeIDs} selectedEmpID={selectedEmpID} setSelectedEmpId={setSelectedEmpId} />
        <YearSection years={years} selectedYear={selectedYear} setSelectedYear={setSelectedYear} />
        <MonthSection months={months} selectedMonth={selectedMonth} setSelectedMonth={setSelectedMonth} />

        {/* submit button action  */}
        <div className="w-full flex flex-col items-center pt-4">
            <button title="Click Here to Generate Document" class="bg-gray-300 w-[120px] hover:scale-[1.1] text-center hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded">
                Submit
            </button>
        </div>

        {/* download button action  */}
        {/* <div>
                        <button class="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded inline-flex items-center">
                            <svg class="fill-current w-4 h-4 mr-2" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M13 8V2H7v6H2l8 8 8-8h-5zM0 18h20v2H0v-2z" /></svg>
                            <span>Download</span>
                        </button>
                    </div>
 */}

    </div>
  )
}


/* Employee ID dropdown */
function EmployeeIdSection({employeeIDs, selectedEmpID, setSelectedEmpId}) {
    return (

        <div className="flex flex-row gap-4 items-center font-semibold overflow-y-auto">
            <label htmlFor="emp_id" className="w-[50px]">Emp. ID</label>
            <select id="emp_id"
                value={selectedEmpID}
                aria-placeholder={"... Select ..."}
                onChange={(e) => setSelectedEmpId(e.target.value)} name="month"
                className="w-[150px] border-none outline-none bg-gray-100 p-1 rounded-md"
            >
                {employeeIDs.map((emp_id) => (
                    <option key={emp_id} value={emp_id}>
                        {emp_id}
                    </option>
                ))}
            </select>
        </div>

    )
}

function YearSection({years, selectedYear, setSelectedYear}) {
    return (

        <div className="flex flex-row items-center gap-4 font-semibold">
            <label htmlFor="year" className="w-[50px]">Year</label>
            <select value={selectedYear}
                onChange={(e) => setSelectedYear(Number(e.target.value))} name="year" id="year" className="w-[150px] border-none outline-none bg-gray-100 p-1 rounded-md">
                {years.reverse().map((year) => (
                    <option key={year} value={year}>
                        {year}
                    </option>
                ))}
            </select>
        </div>

    )
}

function MonthSection({months, selectedMonth, setSelectedMonth}) {
    return (
        <div className="flex flex-row gap-4 items-center font-semibold overflow-y-auto">
            <label htmlFor="month" className="w-[50px]">month</label>
            <select id="month"
                value={selectedMonth}
                onChange={(e) => setSelectedMonth(e.target.value)} name="month" className="w-[150px] border-none outline-none bg-gray-100 p-1 rounded-md">
                {months.reverse().map((month) => (
                    <option key={month} value={month}>
                        {month}
                    </option>
                ))}
            </select>
        </div>

    )
}