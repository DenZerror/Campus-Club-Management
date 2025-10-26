import React, { useState, useEffect } from "react";
import api from "../services/api";

const initialForm = {
  clubName: "",
  category: "Academic",
  description: "",
  presidentEmail: "",
  memberCount: "",
  establishedDate: "",
  status: "Active",
};

const ClubForm = ({ onAdd, setError = () => {}, editId = null }) => {
  const [form, setForm] = useState(initialForm);
  const [successMsg, setSuccessMsg] = useState("");

  useEffect(() => {
    if (editId) {
      api.getClubById(editId).then((club) => {
        setForm({ ...club, memberCount: club.memberCount?.toString() });
      });
    }
  }, [editId]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        await api.updateClub(editId, { ...form, memberCount: Number(form.memberCount) });
        setSuccessMsg("Club updated successfully");
      } else {
        await api.addClub({ ...form, memberCount: Number(form.memberCount) });
        setSuccessMsg("Club added successfully");
      }
      setForm(initialForm);
      onAdd && onAdd();
      setTimeout(() => setSuccessMsg(""), 2000);
    } catch {
      setError("Failed to submit form.");
    }
  };

  return (
    <form
      className="club-form"
      onSubmit={handleSubmit}
    >
      {successMsg && (
        <p
          style={{ color: "green", textAlign: "center", fontWeight: "bold" }}
        >
          {successMsg}
        </p>
      )}

      <input
        name="clubName"
        placeholder="Club name"
        required
        value={form.clubName}
        onChange={handleChange}
      />

<select
name="category"
value={form.category}
onChange={handleChange}
>
<option>Academic</option>
<option>Sports</option>
<option>Cultural</option>
<option>Technical</option>
<option>Social</option>
<option>Community Service</option>
<option>Professional</option>
<option>Other</option>
</select>

<textarea
name="description"
placeholder="Club description and activities..."
value={form.description}
onChange={handleChange}
/>

<input
name="presidentEmail"
placeholder="President email"
type="email"
required
value={form.presidentEmail}
onChange={handleChange}
/>

<input
name="memberCount"
placeholder="Member count"
type="number"
required
value={form.memberCount}
onChange={handleChange}
/>

<input
name="establishedDate"
placeholder="Established date"
type="date"
value={form.establishedDate}
onChange={handleChange}
/>

<select
name="status"
value={form.status}
onChange={handleChange}
>
<option>Active</option>
<option>Inactive</option>
<option>Under Review</option>
</select>

<button
type="submit"
className="submit-btn"
>
{editId ? "Update Club" : "Add Club"}
</button>
</form>
);
};

export default ClubForm;