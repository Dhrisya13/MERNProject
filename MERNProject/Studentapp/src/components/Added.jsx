import { Button, TextField } from "@mui/material"
import axios from "axios"
import { useEffect, useState } from "react"
import { useLocation, useNavigate } from "react-router-dom"

const Added = () => {

  const navigate = useNavigate()
  const location = useLocation()

  const [student, setStudent] = useState({
    Name: "",
    Age: "",
    Dept: "",
    Mark: ""
  })

  /* ---------- Load data if updating ---------- */
  useEffect(() => {
    if (location.state) {
      setStudent(location.state.u)
    }
  }, [location.state])

  /* ---------- Submit ---------- */
  const handleSubmit = () => {

    // UPDATE
    if (location.state) {
      axios.put(
        `http://localhost:4000/update/${location.state.u._id}`,
        student
      )
        .then((res) => {
          alert(res.data)
          navigate("/viewing")
        })
        .catch((err) => console.log(err))
    }

    // ADD
    else {
      axios.post("http://localhost:4000/add", student)
        .then((res) => {
          alert(res.data)
          navigate("/Added")
        })
        .catch((err) => console.log(err))
    }
  }

  const handleInput = (e) => {
    setStudent({
      ...student,
      [e.target.name]: e.target.value
    })
  }

  return (
    <div style={{ padding: "30px" }}>
      <h2>{location.state ? "Update Student" : "Add Student"}</h2>

      <br />

      <TextField
        label="Name"
        name="Name"
        value={student.Name}
        onChange={handleInput}
      />
      <br /><br />

      <TextField
        label="Age"
        name="Age"
        value={student.Age}
        onChange={handleInput}
      />
      <br /><br />

      <TextField
        label="Dept"
        name="Dept"
        value={student.Dept}
        onChange={handleInput}
      />
      <br /><br />

      <TextField
        label="Mark"
        name="Mark"
        value={student.Mark}
        onChange={handleInput}
      />
      <br /><br />

      <Button variant="contained" onClick={handleSubmit}>
        Submit
      </Button>

    </div>
  )
}

export default Added
