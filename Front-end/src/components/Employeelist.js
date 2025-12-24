import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Modal from "react-modal";

const modalStyles = {
  overlay: {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  },
  content: {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    backgroundColor: "#fff",
    padding: "20px",
    borderRadius: "8px",
    boxShadow: "0 0 10px rgba(0, 0, 0, 0.3)",
    maxWidth: "500px",
    width: "450px",
    textAlign: "left",
    height: "500px",
  },
  button: {
    margin: "0 10px",
    padding: "10px 20px",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    fontSize: "16px",
  },
  confirm: {
    backgroundColor: "#ff4d4f",
    color: "#fff",
  },
  cancel: {
    backgroundColor: "#5cb85c",
    color: "#fff",
  },
  hover: {
    opacity: 0.8,
  },
};

const EmployeeList = () => {
  const [employees, setEmployees] = useState([]);
  const [selectedEmployeeId, setSelectedEmployeeId] = useState(null);
  const [deleteModalIsOpen, setDeleteModalIsOpen] = useState(false);

  useEffect(() => {
    getEmployees();
  }, []);

  const getEmployees = async () => {
    try {
      let result = await fetch("http://localhost:5000/Employe");
      result = await result.json();
      setEmployees(result);
    } catch (error) {
      console.error("Error fetching employees:", error);
    }
  };

  const deleteEmployee = async () => {
    if (selectedEmployeeId) {
      try {
        let result = await fetch(
          `http://localhost:5000/Employe/${selectedEmployeeId}`,
          {
            method: "DELETE",
          }
        );
        result = await result.json();
        if (result) {
          getEmployees();
        }
      } catch (error) {
        console.error("Error deleting employee:", error);
      }
    }
    setDeleteModalIsOpen(false);
  };

  return (
    <div className="List">
      <h3>Employees</h3>
      <div className="row">
        <div className="col-md-12">
          <div className="table-wrap">
            <table className="table table-responsive-xl">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Nom</th>
                  <th>Prenom</th>
                  <th>Numero</th>
                  <th>Departement</th>
                  <th>Email</th>
                  <th>Operation</th>
                </tr>
              </thead>
              <tbody>
                {employees.map((item, index) => (
                  <tr key={item._id}>
                    <td>{index + 1}</td>
                    <td>{item.Nom}</td>
                    <td>{item.Prenom}</td>
                    <td>{item.Numero}</td>
                    <td>{item.Departement}</td>
                    <td>{item.Mail}</td>
                    <td>
                      <button
                        onClick={() => {
                          setSelectedEmployeeId(item._id);
                          setDeleteModalIsOpen(true);
                        }}
                        style={{ ...modalStyles.button, ...modalStyles.hover }}
                        className="circle-button danger-button"
                        type="button"
                      >
                        <span className="icon">&#x1F5D1;</span>
                      </button>

                      <Link
                        to={"/update/" + item._id}
                        className="circle-button update-button"
                      >
                        <span className="icon">&#x270E;</span>
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <Modal
        isOpen={deleteModalIsOpen}
        onRequestClose={() => setDeleteModalIsOpen(false)}
        contentLabel="Confirmation de suppression"
        style={modalStyles}
      >
        <h2 style={{ marginBottom: "20px" }}>
          Voulez-vous vraiment supprimer cet employé ?
        </h2>
        <button
          onClick={deleteEmployee}
          style={{ ...modalStyles.button, ...modalStyles.confirm }}
          className="circle-button confirm"
        >
          Oui
        </button>
        <button
          onClick={() => setDeleteModalIsOpen(false)}
          style={{ ...modalStyles.button, ...modalStyles.cancel }}
          className="circle-button cancel"
        >
          Non
        </button>
      </Modal>
    </div>
  );
};

export default EmployeeList;
