import React, { useEffect, useState } from "react";
import ClubForm from "./components/ClubForm";
import ClubList from "./components/ClubList";
import Header from "./components/Header";
import api from "./services/api";
import "./styles.css";
import "./pagination.css";
import "./modal.css";

const App = () => {
  const [clubs, setClubs] = useState([]);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [refresh, setRefresh] = useState(1);
  const [editId, setEditId] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(5);
  const [sortField, setSortField] = useState("clubName");
  const [sortOrder, setSortOrder] = useState("asc");

  const fetchClubs = async () => {
    try {
      const list = await api.getAllClubs();
      setClubs(list || []);
    } catch {
      setError("Failed to fetch clubs.");
      setClubs([]);
    }
  };

  useEffect(() => {
    fetchClubs();
    setCurrentPage(1);
  }, [refresh]);

  useEffect(() => {
    if (error) setTimeout(() => setError(""), 3000);
    if (success) setTimeout(() => setSuccess(""), 2500);
  }, [error, success]);

  const sortedClubs = [...clubs].sort((a, b) => {
    const aVal = a[sortField];
    const bVal = b[sortField];
    if (sortOrder === "asc") return aVal > bVal ? 1 : -1;
    return aVal < bVal ? 1 : -1;
  });

const totalPages = Math.ceil(sortedClubs.length / itemsPerPage);
const startIndex = (currentPage - 1) * itemsPerPage;
const paginatedClubs = sortedClubs.slice(startIndex, startIndex + itemsPerPage);

const handleSort = (field) => {
if (sortField === field) {
setSortOrder(sortOrder === "asc" ? "desc" : "asc");
} else {
setSortField(field);
setSortOrder("asc");
}
};

const handleEdit = (id) => {
setEditId(id);
setShowModal(true);
};

const handleAdd = () => {
setEditId(null);
setShowModal(true);
};

const closeModal = () => {
setShowModal(false);
setEditId(null);
};

return (
<div className="app-container">
<Header />
<main>
{error && <div className="toast toast-error">[Error - You need to specify the message]</div>}
{success && <div className="toast toast-success">{success}</div>}

<div className="toolbar">
<button onClick={handleAdd} className="add-club-btn">
＋ Add New Club
</button>
</div>

<ClubList
clubs={paginatedClubs}
onChange={() => {
fetchClubs();
setSuccess("Changes saved successfully!");
}}
onEdit={handleEdit}
onSort={handleSort}
sortField={sortField}
sortOrder={sortOrder}
startIndex={startIndex}
/>

<div className="pagination">
<button
onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
disabled={currentPage === 1}
>
⟵ Previous
</button>
<span>
Page <strong>{currentPage}</strong> of {totalPages || 1}
</span>
<button
onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
disabled={currentPage === totalPages || totalPages === 0}
>
Next ⟶
</button>
</div>

{showModal && (
<div className="modal-overlay fade-in" onClick={closeModal}>
<div className="modal-content" onClick={(e) => e.stopPropagation()}>
<button className="close-btn" onClick={closeModal}>
×
</button>
<ClubForm
onAdd={() => {
setRefresh((x) => x + 1);
closeModal();
setSuccess(editId ? "Club updated!" : "New club added!");
}}
setError={setError}
editId={editId}
/>
</div>
</div>
)}
</main>
</div>
);
};

export default App;