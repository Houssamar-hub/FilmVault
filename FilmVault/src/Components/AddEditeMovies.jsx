import React, { useState } from "react";

function AddMovieModal({ onClose, onAdd }) {
  const [form, setForm] = useState({
    title: "",
    genre: "",
    year: "",
    rating: 1,
    image: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newMovie = {
      id: Date.now(),
      ...form,
      rating: Number(form.rating)
    };

    onAdd(newMovie);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">

      <div className="w-full max-w-lg bg-[#0b0f19] rounded-xl shadow-xl border border-gray-800">

        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-800">
          <h2 className="text-white text-lg font-semibold">
            Ajouter un film
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white text-lg"
          >
            ✕
          </button>
        </div>

        {/* Body */}
        <form onSubmit={handleSubmit} className="px-6 py-5 space-y-4">

          <div>
            <label className="label">Titre</label>
            <input name="title" onChange={handleChange} className="input-pro" />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="label">Année</label>
              <input name="year" onChange={handleChange} className="input-pro" />
            </div>

            <div>
              <label className="label">Note</label>
              <input
                name="rating"
                type="number"
                min="1"
                max="5"
                onChange={handleChange}
                className="input-pro"
              />
            </div>
          </div>

          <div>
            <label className="label">Genre</label>
            <input name="genre" onChange={handleChange} className="input-pro" />
          </div>

          <div>
            <label className="label">Image URL</label>
            <input name="image" onChange={handleChange} className="input-pro" />
          </div>

          {/* Footer */}
          <div className="flex justify-end gap-3 pt-4 border-t border-gray-800">

            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm text-gray-300 hover:text-white"
            >
              Annuler
            </button>

            <button
              type="submit"
              className="px-5 py-2 text-sm bg-white text-black rounded-md font-medium hover:bg-gray-200 transition"
            >
              Ajouter
            </button>

          </div>

        </form>
      </div>
    </div>
  );
}

export default AddMovieModal;