import { useState, useEffect } from "react"

function App() {
  const [page, setPage] = useState("Data Entry")
const [orgUnit, setOrgUnit] = useState("ဆည်တို (Main)")
const [formGroup, setFormGroup] = useState("Form 1")
const [group, setGroup] = useState("Group A")
const [month, setMonth] = useState("")
const [year, setYear] = useState("")
const [savedData, setSavedData] = useState([])
const [filterGroup, setFilterGroup] = useState("")
const [filterOrgUnit, setFilterOrgUnit] = useState("")
const [filterMonth, setFilterMonth] = useState("")
const [filterYear, setFilterYear] = useState("")
const [filterForm, setFilterForm] = useState("")
const [reportData, setReportData] = useState([])
const [opdPatients, setOpdPatients] = useState("")
const [tableData, setTableData] = useState({})
const filteredData = reportData.filter((item) => {
  return (
    (filterGroup === "" || item.group === filterGroup) &&
    (filterOrgUnit === "" || item.orgUnit === filterOrgUnit) &&
    (filterMonth === "" || item.month === filterMonth) &&
    (filterYear === "" || item.year === filterYear) &&
    (filterForm === "" || item.formGroup === filterForm)
  )
})
const handleSave = () => {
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

  const existingIndex = oldData.findIndex(
    (item) =>
      item.month === month &&
      item.year === year &&
      item.group === group &&
      item.orgUnit === orgUnit &&
      item.formGroup === formGroup
  )

  if (existingIndex !== -1) {
    oldData[existingIndex] = newRecord

    console.log("Updated existing record")
  } else {
    oldData.push(newRecord)

    console.log("Created new record")
  }

  localStorage.setItem(
    "health-data",
    JSON.stringify(oldData)
  )

  console.log("Saved Successfully", newRecord)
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
  const allData = JSON.parse(
    localStorage.getItem("health-data") || "[]"
  )

  const foundRecord = allData.find(
    (item) =>
      item.month === month &&
      item.year === year &&
      item.group === group &&
      item.orgUnit === orgUnit &&
      item.formGroup === formGroup
  )

  if (foundRecord) {
    setTableData(foundRecord.tableData || {})

    console.log("Loaded existing record", foundRecord)
  } else {
    setTableData({})

    console.log("No record found")
  }
}, [month, year, group, orgUnit, formGroup])


const formGroups = {
  "Form 1": [
    {
      title: "1. Primary Health Care",
      columns: [
        "Value"
      ],
      indicators: [
        "01.01 New OPD patients",
        "01.02 New OPD patients aged 60 and above",
        "01.03 OPD patients (new + old)",
        "01.04 Field visits (number of villages/wards)",
        "01.05 Patients during field visits (new + old)",
        "01.06 Patients referred to higher levels (clinic + field visit)",
        "01.07 CHW activities carried out jointly with BHSP"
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
const groupNames = {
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
    <div style={{ display: "flex", height: "100vh" }}>

      {/* Sidebar */}
      <div style={{
        width: "220px",
        background: "#0d6efd",
        color: "white",
        padding: "15px"
      }}>
        <h2>Menu</h2>

        <p onClick={() => setPage("Data Entry")} style={{ cursor: "pointer" }}>
          Data Entry
        </p>

        <p onClick={() => setPage("Reports")} style={{ cursor: "pointer" }}>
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
  onChange={(e) => setFormGroup(e.target.value)}
  style={{ width: "100%", padding: "5px" }}
>
  <option value="Form 1">Form 1</option>
  <option value="Form 2">Form 2</option>
  <option value="Form 3">Form 3</option>
</select>
      </div>

      {/* Main Content */}
      <div style={{ flex: 1, padding: "20px" }}>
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

      <table border={1} width="100%">
      <thead>
  <tr>
    <th style={{ textAlign: "left" }}>
      Indicator
    </th>

    {table.columns.map((column, c) => (
      <th key={c}>{column}</th>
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

      {table.columns.map((column, c) => {
        const key = `${i}-${j}-${c}`

        return (
          <td key={c}>
            <input
              type="text"
              value={tableData[key] || ""}
              onChange={(e) => {
                setTableData({
                  ...tableData,
                  [key]: e.target.value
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
    <div style={{ marginBottom: "20px" }}>

  {/* Group Filter */}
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
        </tr>
      </thead>

      <tbody>
    {filteredData.map((record, index) => (
      <tr key={index}>
        <td>{record.month}</td>
        <td>{record.year}</td>
        <td>{groupNames[record.group] || record.group}</td>
        <td>{record.orgUnit}</td>
        <td>{record.formGroup}</td>
      </tr>
    ))}
  </tbody>
</table>

  </div>
)}

      </div>
    </div>
  )
}

export default App