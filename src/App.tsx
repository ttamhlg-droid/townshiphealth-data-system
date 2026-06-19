import { useState, useEffect, Fragment } from "react"
import * as XLSX from "xlsx"
import { saveAs } from "file-saver"
type TableDataType = Record<
  string,
  Record<string, number>
>
type RecordType = {
  month: string
  year: string
  group: string
  orgUnit: string
  formGroup: FormKey
  tableData?: Record<string, string>
}
type FormKey = "Form 1" | "Form 2" | "Form 3"

function App() {
  const [page, setPage] = useState("Data Entry")
const [orgUnit, setOrgUnit] = useState("ဆည်တို (Main)")
const [formGroup, setFormGroup] = useState<FormKey>("Form 1")
const [group, setGroup] = useState("Group A")
const [month, setMonth] = useState("")
const [year, setYear] = useState("")
const [filterGroup, setFilterGroup] = useState("")
const [filterOrgUnit, setFilterOrgUnit] = useState("")
const [filterMonth, setFilterMonth] = useState("")
const [filterYear, setFilterYear] = useState("")
const [filterForm, setFilterForm] = useState("")
const [reportData, setReportData] = useState<RecordType[]>([])
const [tableData, setTableData] =
  useState<TableDataType>({})

const [selectedRecord, setSelectedRecord] =
  useState<RecordType | null>(null)
const filteredData = (reportData as RecordType[]).filter((item: RecordType) =>
  (filterGroup === "" || item.group === filterGroup) &&
  (filterOrgUnit === "" || item.orgUnit === filterOrgUnit) &&
  (filterMonth === "" || item.month === filterMonth) &&
  (filterYear === "" || item.year === filterYear) &&
  (filterForm === "" || item.formGroup === filterForm)
)
const handleSave = () => {
  console.log("SAVE tableData:", tableData)
  const oldData = JSON.parse(
    localStorage.getItem("health-data") || "[]"
  )

  const newRecord = {
    month,
    year,
    group,
    orgUnit,
    formGroup,
    tableData
  }

  const index = oldData.findIndex(
    (item: RecordType) =>
      item.month === month &&
      item.year === year &&
      item.group === group &&
      item.orgUnit === orgUnit &&
      item.formGroup === formGroup
  )

  if (index !== -1) {
    oldData[index] = newRecord
  } else {
    oldData.push(newRecord)
  }

  localStorage.setItem("health-data", JSON.stringify(oldData))
}
const handleEdit = (record: RecordType) => {
  setMonth(record.month)
  setYear(record.year)
  setGroup(record.group)
  setOrgUnit(record.orgUnit)
  setFormGroup(record.formGroup)
  setTableData(
    (record.tableData as unknown as TableDataType) || {}
  )
  setPage("Data Entry")
}
const handleDelete = (index: number) => {
  const allData: RecordType[] = JSON.parse(
    localStorage.getItem("health-data") || "[]"
  )

  allData.splice(index, 1)

  localStorage.setItem(
    "health-data",
    JSON.stringify(allData)
  )

  setReportData(allData)

  setSelectedRecord(null)
}
const handlePrint = () => {
  const printContent = document.getElementById("print-area")

  if (!printContent) return

  const printWindow = window.open("", "_blank")

  if (!printWindow) return

  printWindow.document.write(`
    <html>
      <head>
        <title>Health Report</title>

        <style>
          body {
            font-family: Arial, sans-serif;
            padding: 20px;
          }

          h3 {
            margin-bottom: 20px;
          }

          table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 20px;
          }

          th, td {
            border: 1px solid #000;
            padding: 8px;
            text-align: left;
          }

          th {
            background: #f2f2f2;
          }

          button {
            display: none;
          }
        </style>
      </head>

      <body>
        ${printContent.innerHTML}
      </body>
    </html>
  `)

  printWindow.document.close()

  printWindow.focus()

  printWindow.print()

  printWindow.close()
}
const exportToExcel = () => {
  const cleanData = filteredData.map((item) => ({
    "လ": item.month,
    "နှစ်": item.year,
    "အုပ်စု": groupNames[item.group] || item.group,
    "ကျန်းမာရေးဌာန": item.orgUnit,
    "ဖောင်": item.formGroup
  }))

  const ws = XLSX.utils.json_to_sheet(cleanData)

  const wb = XLSX.utils.book_new()
  XLSX.utils.book_append_sheet(wb, ws, "Report")

  const excelBuffer = XLSX.write(wb, {
    bookType: "xlsx",
    type: "array"
  })

  const data = new Blob([excelBuffer], {
    type: "application/octet-stream"
  })

  saveAs(data, "health-report.xlsx")
}
useEffect(() => {
  if (page === "Reports") {
    const data = JSON.parse(
      localStorage.getItem("health-data") || "[]"
    )

    setReportData(data)

    console.log("Report Data:", data)
  }
}, [page])
useEffect(() => {
  const allData: RecordType[] = JSON.parse(
    localStorage.getItem("health-data") || "[]"
  )

  const foundRecord = allData.find(
    (item: RecordType) =>
      item.month === month &&
      item.year === year &&
      item.group === group &&
      item.orgUnit === orgUnit &&
      item.formGroup === formGroup
  )

  if (foundRecord) {
    const safeTableData =
      foundRecord.tableData || {}
      setTableData(
        safeTableData as unknown as TableDataType
      )
    console.log("Loaded record", foundRecord)
  } else {
    setTableData({})
  }
}, [month, year, group, orgUnit, formGroup])


const formGroups = {
  "Form 1": [
  {
    title: "1. Primary Health Care",
    columns: ["Value"],
    indicators: [
      "01.01 New OPD patients",
      "01.02 New OPD patients aged 60 and above",
      "01.03 OPD patients (new + old)",
      "01.04 Field visits (number of villages/wards)",
      "01.05 Patients during field visits (new + old)",
      "01.06 Patients referred to higher levels (clinic + field visit)",
      "01.07 CHW activities carried out jointly with BHSP"
    ]
  },

  {
    title: "2. Maternal and Reproductive Health",
    columns: ["Value"],
    indicators: [
      "02.01 Pregnant women newly registered",
      "02.02 Pregnant women newly registered at around 12 weeks of pregnancy",
      "02.03 Newly registered pregnant women who become pregnant within 24 months of the last delivery",
      "02.04 Pregnant women received ANC (new + old)",
      "02.05 Home deliveries by Reporting SBA",
      "02.06 Institutional Deliveries",
      "02.08 Mothers received at least 4 ANC (delivered by BHS and others)",
      "02.09 Mothers received uterotonic drugs immediately after delivery",
      "02.10 Mothers received postnatal care from BHS within 48 hours of delivery (new)",
      "02.11 Mothers received postnatal care from BHSP within 42 days of delivery (new + old)",
      "02.12 Mothers referred to higher levels by BHS (during pregnancy, delivery and postnatal period)",
      "02.14 Home deliveries by AMW",
      "02.15 Mothers referred to higher levels by AMW (during pregnancy, delivery and postnatal period)"
    ]
  }
],

  "Form 2": [
    {
      title: "2. Maternal Health",
      columns: [
        "Value"
      ],
      indicators: [
        "02.01 Antenatal care visits",
        "02.02 Deliveries",
        "02.03 Postnatal care"
      ]
    }
  ],

  "Form 3": [
    {
      title: "3. Child Health",
      columns: [
        "Value"
      ],
      indicators: [
        "03.01 Immunization",
        "03.02 Under 5 checkups"
      ]
    }
  ]
}
const groupNames: Record<string, string> = {
  "Group A": "ဆည်တို SH",
  "Group B": "ကျောက်တန်း SH",
  "Group C": "ရုံးတော RHC",
  "Group D": "နှောကန် RHC",
  "Group E": "မှရိုး RHC",
  "Group F": "မြောက်လည် RHC",
  "Group G": "မလှိုင် MCH"
}
  const orgGroups = {
    "Group A": [
      "01. ဆည်တို (Main)",
      "02. ဆပ်ခင်းကြီး S/C",
      "03. ယာကြီးကုန်း S/C",
      "04. လယ်ဗျား S/C",
      "05. ဖျောက်ဆိပ်ကုန်း S/C",
      "06. အုတ်ကြီး S/C",
      "07. ဆင်ကျုံး S/C",
      "08. တောင်ရိုးတဲ S/C"
    ],
  
    "Group B": [
      "01. ကျောက်တန်း (Main)",
      "02. လက်ပံချိုင်း S/C",
      "03. မြင်းဦးလှဲ့ S/C",
      "04. ပန်းအိုင် S/C",
      "05. ရေထွက် S/C",
      "06. သဲကျွန်းစံပြ S/C",
      "07. ရေနီ S/C",
      "08. ခေါင်းဆေးကန် S/C",
      "09. ကမ္ဘားဖြူ S/C",
      "10. ကံတွင်း S/C"
    ],
"Group C": [
  "01. ရုံးတော (Main)",
  "02. နတ်စင်ကုန်း S/C",
  "03. ဝါးခွ S/C",
  "04. သရက်ကန် S/C",
  "05. အုတ်ဖိုကန် S/C"
],
"Group D": [
  "01. နှောကန် (Main)",
  "02. ရွာတန်းရှည်ရှည် S/C",
  "03. ကျွဲခြံကျွဲခြံ S/C",
  "04. သက္ကယ်ကျင်း S/C",
  "05. သရက္ကောင်းပင်ပင် S/C",
  "06. ဆုံတွင်း S/C",
 "07. သုံးတောင်ရွာမမ S/C"
],
"Group E": [
      "01. မှရိုး (Main)",
      "02. ထမ္မကြီး S/C",
      "03. ဖက်ကုန်းS/C",
      "04. အောင်စည် S/C",
      "05. ရုံးပင်စောက် S/C",
      "06. လယ်တကောင်းS/C",
      "07. သပြေပင် S/C",
      "08. ရွာသစ်သစ် S/C"
],
"Group F": [
      "01. ‌မြောက်လည်(Main)",
      "02. ရွှေပေါ်ကျွန်းS/C",
      "03. မြင်းတွင်းS/C",
      "04. မကျီးပင်ပုS/C",
      "05. ညောင်အုပ် S/C",
      "06. ချင်းလျားS/C",
      "07. ကုန်းလည်လည်S/C"
],
"Group G": [
      "01. ‌မလှိုင်(MCH)"
],

  }

  
  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
  
     {/* Sidebar */}
<div style={{
  width: "220px",
  background: "#0d6efd",
  color: "white",
  padding: "20px",
  boxShadow: "2px 0 10px rgba(0,0,0,0.15)"
}}>
        <h2>Menu</h2>

        <p
  onClick={() => setPage("Data Entry")}
  style={{
    cursor: "pointer",
    padding: "10px",
    borderRadius: "6px",
    marginBottom: "6px",
    background: page === "Data Entry" ? "rgba(255,255,255,0.2)" : "transparent"
  }}
>
  Data Entry
</p>

<p
  onClick={() => setPage("Reports")}
  style={{
    cursor: "pointer",
    padding: "10px",
    borderRadius: "6px",
    marginBottom: "6px",
    background: page === "Reports" ? "rgba(255,255,255,0.2)" : "transparent"
  }}
>
  Reports
</p>
        <br />

<label>ကျန်းမာရေးဌာန</label>
<br />

<select
  value={group}
  onChange={(e) => {
    const selectedGroup = e.target.value

    setGroup(selectedGroup)

    setOrgUnit(
      orgGroups[selectedGroup as keyof typeof orgGroups][0]
    )
  }}
  style={{ width: "100%", padding: "5px" }}
>
  <option value="Group A">ဆည်တို SH</option>
  <option value="Group B">ကျောက်တန်း SH</option>
  <option value="Group C">ရုံးတော RHC</option>
  <option value="Group D">နှောကန် RHC</option>
  <option value="Group E">မှရိုး RHC</option>
  <option value="Group G">မလှိုင် MCH</option>
</select>

<br /><br />

<label>ကျန်းမာရေးဌာနခွဲများ</label>
<br />

<select
  value={orgUnit}
  onChange={(e) => setOrgUnit(e.target.value)}
  style={{ width: "100%", padding: "5px" }}
>
  {orgGroups[group as keyof typeof orgGroups].map((unit, i) => (
    <option key={i} value={unit}>
      {unit}
    </option>
  ))}
</select>

<br /><br />

<label>Form Group</label>
<br />

<select
  value={formGroup}
  onChange={(e) => setFormGroup(e.target.value as FormKey)}
  style={{ width: "100%", padding: "5px" }}
>
  <option value="Form 1">Form 1</option>
  <option value="Form 2">Form 2</option>
  <option value="Form 3">Form 3</option>
</select>
      </div>

      {/* Main Content */}
<div style={{
  flex: 1,
  padding: "25px",
  background: "#f5f6fa"
}}>
        <h1>Health Data System</h1>

        <h2>{page}</h2>

        {page === "Data Entry" && (
  <div style={{ marginTop: "20px" }}>

            <br />

            {/* Month / Year */}
            <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>

<input
  placeholder="Month"
  value={month}
  onChange={(e) => setMonth(e.target.value)}
/>

<input
  placeholder="Year"
  value={year}
  onChange={(e) => setYear(e.target.value)}
/>

<button onClick={handleSave}>
  Save
</button>

</div>

{/* TABLE SECTION */}
<div style={{ marginTop: "20px" }}>

  {formGroups[formGroup]?.map((table, i) => (
    <div key={i} style={{ marginBottom: "25px" }}>

<h3>{table.title}</h3>

<table
  style={{
    width: "100%",
    borderCollapse: "collapse",
    background: "white",
    borderRadius: "10px",
    overflow: "hidden",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
  }}
>
     <thead>
  <tr style={{ background: "#0d6efd", color: "white" }}>
    <th style={{ textAlign: "left", padding: "12px" }}>
      Indicator
    </th>

    {table.columns.map((column, c) => (
      <th
        key={c}
        style={{
          padding: "12px",
          textAlign: "center",
          whiteSpace: "nowrap"
        }}
      >
        {column}
      </th>
    ))}
  </tr>
</thead>

<tbody>
  {table.indicators.map((item, j) => (
    <tr key={j}>
      <td
        style={{
          textAlign: "left",
          padding: "6px"
        }}
      >
        {item}
      </td>

      {table.columns.map((_, c) => {

        return (
          <td key={c}>
            <input
  type="number"
  value={tableData?.[table.title]?.[item] || ""}
  onChange={(e) => {
    setTableData({
      ...tableData,
      [table.title]: {
        ...tableData?.[table.title],
        [item]: Number(e.target.value)
      }
    })
  }}
/>
          </td>
        )
      })}
    </tr>
  ))}
</tbody>

</table>

</div>
))}

</div>

</div>
)}

{page === "Reports" && (
  <div style={{ marginTop: "20px" }}>

<h3>Saved Records ({reportData.length})</h3>

<button
  onClick={exportToExcel}
  style={{
    marginTop: "10px",
    padding: "8px 15px",
    background: "#198754",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer"
  }}
>
  Export to Excel
</button>

<div style={{ marginBottom: "20px" }}>
  {/* Filters start here */}
  <select onChange={(e) => setFilterGroup(e.target.value)}>
    <option value="">All Group</option>
    <option value="Group A">ဆည်တို SH</option>
    <option value="Group B">ကျောက်တန်း SH</option>
    <option value="Group C">ရုံးတော RHC</option>
  </select>

  {/* OrgUnit Filter */}
  <select onChange={(e) => setFilterOrgUnit(e.target.value)}>
    <option value="">All OrgUnit</option>
    <option value="01. ဆည်တို (Main)">ဆည်တို (Main)</option>
    <option value="02. လက်ပံချိုင်း S/C">လက်ပံချိုင်း S/C</option>
  </select>

  {/* Month Filter */}
  <input
    placeholder="Month"
    onChange={(e) => setFilterMonth(e.target.value)}
  />

  {/* Year Filter */}
  <input
    placeholder="Year"
    onChange={(e) => setFilterYear(e.target.value)}
  />

  {/* Form Filter */}
  <select onChange={(e) => setFilterForm(e.target.value)}>
    <option value="">All Form</option>
    <option value="Form 1">Form 1</option>
    <option value="Form 2">Form 2</option>
    <option value="Form 3">Form 3</option>
  </select>

</div>

    <table
      border={1}
      width="100%"
      cellPadding={8}
      style={{ borderCollapse: "collapse" }}
    >
      <thead>
      <tr>
  <th>Month</th>
  <th>Year</th>
  <th>Group</th>
  <th>Org Unit</th>
  <th>Form</th>
  <th>Action</th>
</tr>
      </thead>

      <tbody>
  {filteredData.map((record, index) => (
    <tr
      key={index}
      onClick={() => setSelectedRecord(record)}
      style={{
        cursor: "pointer",
        background: index % 2 === 0 ? "#ffffff" : "#f8f9fa"
      }}
      onMouseOver={(e) => {
        e.currentTarget.style.background = "#eaf1ff"
      }}
      onMouseOut={(e) => {
        e.currentTarget.style.background =
          index % 2 === 0 ? "#ffffff" : "#f8f9fa"
      }}
    >
      <td style={{ padding: "10px", borderBottom: "1px solid #eee" }}>
        {record.month}
      </td>

      <td style={{ padding: "10px", borderBottom: "1px solid #eee" }}>
        {record.year}
      </td>

      <td style={{ padding: "10px", borderBottom: "1px solid #eee" }}>
        {groupNames[record.group] || record.group}
      </td>

      <td style={{ padding: "10px", borderBottom: "1px solid #eee" }}>
        {record.orgUnit}
      </td>

      <td style={{ padding: "10px", borderBottom: "1px solid #eee" }}>
  {record.formGroup}
</td>

<td style={{ padding: "10px", borderBottom: "1px solid #eee" }}>
  <button
    onClick={(e) => {
      e.stopPropagation()
      handleEdit(record)
    }}
    style={{
      background: "#0d6efd",
      color: "white",
      border: "none",
      padding: "6px 10px",
      borderRadius: "5px",
      cursor: "pointer",
      marginRight: "5px"
    }}
  >
    Edit
  </button>

  <button
    onClick={(e) => {
      e.stopPropagation()
      handleDelete(index)
    }}
    style={{
      background: "#dc3545",
      color: "white",
      border: "none",
      padding: "6px 10px",
      borderRadius: "5px",
      cursor: "pointer"
    }}
  >
    Delete
  </button>
</td>

</tr>
))}
</tbody>
</table>
{selectedRecord && (
  <div
    id="print-area"
    style={{ marginTop: "30px" }}
  >

<h3>Record Details</h3>

<button
  onClick={handlePrint}
  style={{
    background: "#0d6efd",
    color: "white",
    border: "none",
    padding: "10px 15px",
    borderRadius: "5px",
    cursor: "pointer",
    marginBottom: "20px"
  }}
>
🖨️ Print
  </button>

  <div
    style={{
      background: "#f8f9fa",
      padding: "15px",
      borderRadius: "8px",
      display: "flex",
      gap: "30px",
      marginBottom: "20px",
      flexWrap: "wrap"
    }}
>
  <div>
    <strong>Month:</strong> {selectedRecord.month}
  </div>

  <div>
    <strong>Year:</strong> {selectedRecord.year}
  </div>

  <div>
    <strong>Org Unit:</strong> {selectedRecord.orgUnit}
  </div>

  <div>
    <strong>Form:</strong> {selectedRecord.formGroup}
  </div>
</div>

    <table
      border={1}
      width="100%"
      cellPadding={8}
      style={{ borderCollapse: "collapse" }}
    >
      <thead>
        <tr>
          <th>Indicator</th>
          <th>Value</th>
        </tr>
      </thead>

      <tbody>
  {formGroups[selectedRecord.formGroup as FormKey]?.map(
    (table, tableIndex) => (
      <Fragment key={tableIndex}>
        <tr>
          <td
            colSpan={2}
            style={{
              background: "#eee",
              fontWeight: "bold"
            }}
          >
            {table.title}
          </td>
        </tr>
{table.indicators.map((item, index) => {
         const value =
         (
           selectedRecord.tableData?.[
             table.title
           ] as Record<string, number> | undefined
         )?.[item] ?? 0
          return (
            <tr key={`${tableIndex}-${index}`}>
              <td
                style={{
                  textAlign: "left",
                  padding: "6px"
                }}
              >
                {item}
              </td>

              <td>{value}</td>
            </tr>
          )
        })}
      </Fragment>
    )
  )}
</tbody>
    </table>

  </div>
)}

  </div>
)}

      </div>
    </div>
  )
}

export default App