import {
  Button,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow
} from "@mui/material"
import React, { useEffect, useState } from "react"
import axios from "axios"
import { useNavigate } from "react-router-dom"

const Viewing = () => {

  const [user, setUser] = useState([])
  const navigate = useNavigate()

  useEffect(() => {
    axios.get("http://localhost:4000/view")
      .then((res) => {
        setUser(res.data)
      })
      .catch((err) => console.log(err))
  }, [])

  const handleDelete = (id) => {
    axios.delete(`http://localhost:4000/remove/${id}`)
      .then((res) => {
        alert(res.data)
        setUser(user.filter((u) => u._id !== id))
      })
      .catch((err) => console.log(err))
  }

  const handleUpdate = (u) => {
    navigate("/Added", { state: { u } })
  }

  return (
    <TableContainer component={Paper}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Name</TableCell>
            <TableCell>Age</TableCell>
            <TableCell>Dept</TableCell>
            <TableCell>Mark</TableCell>
            <TableCell>Actions</TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {user.map((u) => (
            <TableRow key={u._id}>
              <TableCell>{u.Name}</TableCell>
              <TableCell>{u.Age}</TableCell>
              <TableCell>{u.Dept}</TableCell>
              <TableCell>{u.Mark}</TableCell>
              <TableCell>
                <Button
                  variant="contained"
                  color="error"
                  onClick={() => handleDelete(u._id)}
                  sx={{ mr: 1 }}
                >
                  Delete
                </Button>

                <Button
                  variant="contained"
                  onClick={() => handleUpdate(u)}
                >
                  Update
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>

      </Table>
    </TableContainer>
  )
}

export default Viewing
