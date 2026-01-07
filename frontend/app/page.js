"use client";
import { useEffect, useState } from "react";

const API = process.env.NEXT_PUBLIC_API_URL;

export default function Home() {
  const [contacts, setContacts] = useState([]);
  const [form, setForm] = useState({ name: "", email: "", phone: "" });
  const [editId, setEditId] = useState(null);

  const fetchContacts = async () => {
    const res = await fetch(`${API}/api/contacts`);
    setContacts(await res.json());
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  const submit = async () => {
    if (!form.name || !form.email || !form.phone) return;

    if (editId) {
      await fetch(`${API}/api/contacts/${editId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      setEditId(null);
    } else {
      await fetch(`${API}/api/contacts`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
    }

    setForm({ name: "", email: "", phone: "" });
    fetchContacts();
  };

  const editContact = (c) => {
    setForm({ name: c.name, email: c.email, phone: c.phone });
    setEditId(c._id);
  };

  const deleteContact = async (id) => {
    if (!confirm("Delete this contact?")) return;
    await fetch(`${API}/api/contacts/${id}`, { method: "DELETE" });
    fetchContacts();
  };

  return (
    <main className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-lg p-6">
        <h1 className="text-2xl font-bold text-blue-600 text-center mb-6">
          📇 Contact Manager
        </h1>

        {/* Form */}
        <div className="space-y-4">
          <input
            className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Full Name"
            value={form.name}
            onChange={e => setForm({ ...form, name: e.target.value })}
          />

          <input
            className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Email Address"
            value={form.email}
            onChange={e => setForm({ ...form, email: e.target.value })}
          />

          <input
            className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Phone Number"
            value={form.phone}
            onChange={e => setForm({ ...form, phone: e.target.value })}
          />

          <button
            onClick={submit}
            className="w-full bg-blue-600 text-white py-2 rounded-lg font-medium hover:bg-blue-700 transition"
          >
            {editId ? "Update Contact" : "Add Contact"}
          </button>
        </div>
      </div>

      {/* Contact List */}
      <div className="max-w-3xl mx-auto mt-8 grid gap-4">
        {contacts.map(c => (
          <div
            key={c._id}
            className="bg-white rounded-xl shadow-md p-5 flex justify-between items-center"
          >
            <div>
              <h3 className="font-semibold text-lg">{c.name}</h3>
              <p className="text-gray-500">{c.email}</p>
              <p className="text-gray-500">{c.phone}</p>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => editContact(c)}
                className="px-4 py-1 bg-yellow-400 rounded-lg hover:bg-yellow-500 transition"
              >
                Edit
              </button>

              <button
                onClick={() => deleteContact(c._id)}
                className="px-4 py-1 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
