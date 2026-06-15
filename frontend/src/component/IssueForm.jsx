import { useState } from "react";
import axios from "axios";

function IssueForm() {
  const [form, setForm] = useState({
    issueTitle: "",
    issueDescription: "",
    priority: "",
    owner: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:5000/api/issues", form);
      alert("Issue Created");
      setForm({
        issueTitle: "",
        issueDescription: "",
        priority: "",
        owner: "",
      });
    } catch (error) {
      console.error(error);
      alert("Error Creating Issue");
    }
  };
  return (
    <div>
      <h1>Create Issue</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Issue Title:</label>
          <br />
          <input type="text" name="issueTitle" value={form.issueTitle} onChange={handleChange} required/>
        </div>
        <br />

        <div>
          <label>Issue Description:</label>
          <br />
          <textarea name="issueDescription" value={form.issueDescription} onChange={handleChange} required/>
        </div>
        <br />

        <div>
          <label>Priority:</label>
          <br />
          <select name="priority" value={form.priority}onChange={handleChange}required>
            <option value="">Select Priority</option>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>
        </div>
        <br />

        <div>
          <label>Owner:</label>
          <br />
          <input type="text" name="owner"  value={form.owner}onChange={handleChange}required/>
        </div>

        <br />
        <button type="submit">Create Issue</button>
      </form>
    </div>
  );
}

export default IssueForm;