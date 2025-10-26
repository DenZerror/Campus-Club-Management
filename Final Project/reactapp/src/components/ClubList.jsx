import React from "react";
import api from "../services/api";

const ClubList = ({
  clubs = [],
  onChange = () => {},
  onEdit = () => {},
  onSort = () => {},
  sortField = "",
  sortOrder = "asc",
  startIndex = 0,
}) => {
  const getStatusStyle = (status) => {
    const styles = {
      Active: { backgroundColor: '#d1fae5', color: '#065f46', padding: '4px 8px', borderRadius: '4px', fontWeight: '600' },
      Inactive: { backgroundColor: '#fee2e2', color: '#991b1b', padding: '4px 8px', borderRadius: '4px', fontWeight: '600' },
      Pending: { backgroundColor: '#fef3c7', color: '#92400e', padding: '4px 8px', borderRadius: '4px', fontWeight: '600' }
    };
    return styles[status] || { backgroundColor: '#ffba8c', color: '#374151', padding: '4px 8px', borderRadius: '9px', fontWeight: '600' };
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this club?")) {
      try {
        await api.deleteClub(id);
        onChange();
      } catch (error) {
        alert("Failed to delete club");
      }
    }
  };

  if (!clubs || clubs.length === 0) {
    return (
      <p>
        No clubs found. Start by creating the first club!
      </p>
    );
  }

  return (
    <div className="table-container">
      <table>
        <thead>
          <tr>
            <th style={{ width: "5%" }}>ID</th>
            <th onClick={() => onSort("clubName")} style={{ cursor: "pointer", width: "20%" }}>
              Club Name {sortField === "clubName" && (sortOrder === "asc" ? "↑" : "↓")}
            </th>
            <th onClick={() => onSort("category")} style={{ cursor: "pointer", width: "12%" }}>
              Category {sortField === "category" && (sortOrder === "asc" ? "↑" : "↓")}
            </th>
            <th onClick={() => onSort("presidentEmail")} style={{ cursor: "pointer", width: "20%" }}>
              President {sortField === "presidentEmail" && (sortOrder === "asc" ? "↑" : "↓")}
            </th>
            <th onClick={() => onSort("memberCount")} style={{ cursor: "pointer", width: "8%" }}>
              Members {sortField === "memberCount" && (sortOrder === "asc" ? "↑" : "↓")}
            </th>
            <th onClick={() => onSort("establishedDate")} style={{ cursor: "pointer", width: "12%" }}>
              Established {sortField === "establishedDate" && (sortOrder === "asc" ? "↑" : "↓")}
            </th>
            <th onClick={() => onSort("status")} style={{ cursor: "pointer", width: "8%" }}>
              Status {sortField === "status" && (sortOrder === "asc" ? "↑" : "↓")}
            </th>
            <th style={{ width: "15%" }}>Actions</th>
          </tr>
        </thead>
      <tbody>
{clubs.map((club, index) => (
<tr
key={club.id}
>
<td>{startIndex + index + 1}</td>
<td>{club.clubName}</td>
<td>{club.category}</td>
<td>{club.presidentEmail}</td>
<td>{club.memberCount}</td>
<td>{club.establishedDate}</td>
<td><span style={getStatusStyle(club.status)}>{club.status}</span></td>
<td>
<button
onClick={() => onEdit(club.id)}
>
Edit
</button>
<button
onClick={() => handleDelete(club.id)}
style={{ marginLeft: "8px" }}
>
Delete
</button>
</td>
</tr>
))}
</tbody>
      </table>
    </div>
);
};

export default ClubList;