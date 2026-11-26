import React, { useEffect, useState } from "react";
import axios from "axios";

function Office() {
  const [officeName, setOfficeName] = useState("");
  const [officeNumber, setOfficeNumber] = useState("");
  const [offices, setOffices] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchOffices();
  }, []);

  async function fetchOffices() {
    try {
      const response = await axios.get("http://localhost:8082/api/office/all");
      setOffices(response.data);
    } catch (error) {
      console.error("Failed to fetch offices:", error);
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (editingId !== null) {
      await updateOffice();
    } else {
      await saveOffice();
    }
  }

  async function saveOffice() {
    try {
      const response = await axios.post("http://localhost:8082/api/office/create", {
        name: officeName,
        officeNumber: parseInt(officeNumber, 10),
      });

      if (response.status === 200 || response.status === 201) {
        alert("Office created successfully");
        resetForm();
        fetchOffices();
      } else {
        alert("Office is not saved");
      }
    } catch (error) {
      if (error.response?.status === 409) {
        alert("Office already exists");
      } else {
        alert("This is the error: " + error);
      }
    }
  }

  async function updateOffice() {
    try {
      const response = await axios.put(
        `http://localhost:8082/api/office/update/${editingId}`,
        {
          id: editingId,
          name: officeName,
          officeNumber: parseInt(officeNumber, 10),
        }
      );

      if (response.status === 200) {
        alert("Office updated successfully");
        resetForm();
        fetchOffices();
      }
    } catch (error) {
      if (error.response?.status === 404) {
        alert("Office not found");
      } else if (error.response?.status === 409) {
        alert("Office name or number already exists");
      } else {
        alert("This is the error: " + error);
      }
    }
  }

  function startEdit(office) {
    setEditingId(office.id);
    setOfficeName(office.name);
    setOfficeNumber(String(office.officeNumber));
  }

  function resetForm() {
    setEditingId(null);
    setOfficeName("");
    setOfficeNumber("");
  }

  async function handleDelete(id) {
    if (!window.confirm("Are you sure you want to delete this office?")) {
      return;
    }
    try {
      const response = await axios.delete(
        `http://localhost:8082/api/office/delete/${id}`
      );

      if (response.status === 200) {
        alert("Office deleted successfully");
        if (editingId === id) {
          resetForm();
        }
        fetchOffices();
      }
    } catch (error) {
      if (error.response?.status === 404) {
        alert("Office not found");
      } else {
        alert("This is the error: " + error);
      }
    }
  }

  const filteredOffices = offices.filter((office) => {
    const query = searchTerm.toLowerCase().trim();
    const matchesName = office.name?.toLowerCase().includes(query);
    const matchesNumber = String(office.officeNumber).includes(query);
    return matchesName || matchesNumber;
  });

  return (
    <div style={styles.container}>
      {/* CREATE / UPDATE OFFICE FORM */}
      <h2 style={styles.heading}>
        {editingId !== null ? "Update Office" : "Add New Office"}
      </h2>
      <form onSubmit={handleSubmit} style={styles.form}>
        <div style={styles.fieldRow}>
          <label style={styles.label}>Office name:</label>
          <input
            type="text"
            value={officeName}
            onChange={(e) => setOfficeName(e.target.value)}
            style={styles.input}
            required
          />
        </div>

        <div style={styles.fieldRow}>
          <label style={styles.label}>Office Number:</label>
          <input
            type="number"
            value={officeNumber}
            onChange={(e) => setOfficeNumber(e.target.value)}
            style={styles.input}
            required
          />
        </div>

        <div style={styles.buttonGroup}>
          <button type="submit" style={styles.button}>
            {editingId !== null ? "Update Office" : "Save Office"}
          </button>
          {editingId !== null && (
            <button
              type="button"
              onClick={resetForm}
              style={styles.cancelButton}
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      {/* DISPLAY ALL OFFICES + SEARCH + ACTION COLUMN */}
      <h2 style={styles.heading}>Available Offices</h2>

      <input
        type="text"
        placeholder="Search by office name or office number..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={styles.searchInput}
      />

      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.th}>#</th>
            <th style={styles.th}>Office Name</th>
            <th style={styles.th}>Office Number</th>
            <th style={styles.th}>Action</th>
          </tr>
        </thead>
        <tbody>
          {filteredOffices.length === 0 ? (
            <tr>
              <td colSpan="4" style={styles.emptyCell}>
                No offices found.
              </td>
            </tr>
          ) : (
            filteredOffices.map((office, index) => (
              <tr key={office.id}>
                <td style={styles.td}>{index + 1}</td>
                <td style={styles.td}>{office.name}</td>
                <td style={styles.td}>{office.officeNumber}</td>
                <td style={styles.td}>
                  <button
                    type="button"
                    onClick={() => startEdit(office)}
                    style={styles.updateButton}
                  >
                    Update
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(office.id)}
                    style={styles.deleteButton}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    padding: "40px 20px",
    fontFamily: "Arial, sans-serif",
    backgroundColor: "#f5f5f5",
    color: "#111",
  },
  heading: {
    fontSize: "24px",
    fontWeight: "bold",
    margin: "16px 0",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "12px",
    marginBottom: "32px",
  },
  fieldRow: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
  },
  label: {
    minWidth: "120px",
    textAlign: "right",
    fontSize: "16px",
  },
  input: {
    padding: "8px 10px",
    fontSize: "15px",
    borderRadius: "4px",
    border: "1px solid #888",
    width: "220px",
  },
  searchInput: {
    padding: "10px 12px",
    fontSize: "15px",
    borderRadius: "4px",
    border: "1px solid #888",
    width: "100%",
    maxWidth: "650px",
    marginBottom: "16px",
  },
  buttonGroup: {
    display: "flex",
    gap: "10px",
    marginTop: "8px",
  },
  button: {
    padding: "8px 16px",
    fontSize: "15px",
    borderRadius: "4px",
    border: "1px solid #666",
    backgroundColor: "#e0e0e0",
    cursor: "pointer",
  },
  cancelButton: {
    padding: "8px 16px",
    fontSize: "15px",
    borderRadius: "4px",
    border: "1px solid #888",
    backgroundColor: "#fff",
    cursor: "pointer",
  },
  table: {
    width: "100%",
    maxWidth: "650px",
    borderCollapse: "collapse",
    backgroundColor: "#fff",
  },
  th: {
    border: "1px solid #ccc",
    padding: "10px 12px",
    backgroundColor: "#e8e8e8",
    textAlign: "left",
  },
  td: {
    border: "1px solid #ccc",
    padding: "10px 12px",
  },
  emptyCell: {
    border: "1px solid #ccc",
    padding: "16px",
    textAlign: "center",
    color: "#666",
  },
  updateButton: {
    padding: "6px 12px",
    marginRight: "8px",
    fontSize: "14px",
    borderRadius: "4px",
    border: "1px solid #555",
    backgroundColor: "#d9edf7",
    cursor: "pointer",
  },
  deleteButton: {
    padding: "6px 12px",
    fontSize: "14px",
    borderRadius: "4px",
    border: "1px solid #a94442",
    backgroundColor: "#f2dede",
    color: "#a94442",
    cursor: "pointer",
  },
};

export default Office;