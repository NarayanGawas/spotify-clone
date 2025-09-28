import React, { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { UserData } from "../context/User";
import { SongData } from "../context/Song";
import { MdDelete } from "react-icons/md";

const Admin = () => {
  const { user } = UserData();
  const {
    albums,
    songs,
    addAlbum,
    addSong,
    addThumbnail,
    deleteSong,
    loading,
  } = SongData();
  const navigate = useNavigate();

  useEffect(() => {
    if (user && user.role !== "admin") {
      navigate("/", { replace: true });
    }
  }, [user, navigate]);

  // Album states
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [albumFile, setAlbumFile] = useState(null);

  // Song states
  const [songTitle, setSongTitle] = useState("");
  const [songDescription, setSongDescription] = useState("");
  const [songFile, setSongFile] = useState(null);
  const [singer, setSinger] = useState("");
  const [selectedAlbum, setSelectedAlbum] = useState("");

  // Thumbnail state per song
  const [thumbnailFiles, setThumbnailFiles] = useState({});

  const handleAlbumFileChange = (e) => setAlbumFile(e.target.files[0]);
  const handleSongFileChange = (e) => setSongFile(e.target.files[0]);
  const handleThumbnailChange = (id, e) =>
    setThumbnailFiles({ ...thumbnailFiles, [id]: e.target.files[0] });

  // Handlers
  const addAlbumHandler = (e) => {
    e.preventDefault();
    if (!albumFile) return;
    const formData = new FormData();
    formData.append("title", title);
    formData.append("description", description);
    formData.append("thumbnail", albumFile);
    addAlbum(formData);
    setTitle("");
    setDescription("");
    setAlbumFile(null);
  };

  const addSongHandler = (e) => {
    e.preventDefault();
    if (!songFile) return;
    const formData = new FormData();
    formData.append("title", songTitle);
    formData.append("description", songDescription);
    formData.append("singer", singer);
    formData.append("album", selectedAlbum);
    formData.append("audio", songFile);
    addSong(formData);
    setSongTitle("");
    setSongDescription("");
    setSinger("");
    setSelectedAlbum("");
    setSongFile(null);
  };

  const addThumbnailHandler = (id) => {
    const file = thumbnailFiles[id];
    if (!file) return;
    const formData = new FormData();
    formData.append("thumbnail", file);
    addThumbnail(id, formData);
    // Clear the file input after upload
    setThumbnailFiles({ ...thumbnailFiles, [id]: null });
    // Reset the file input element
    const fileInput = document.querySelector(`input[data-song-id="${id}"]`);
    if (fileInput) {
      fileInput.value = '';
    }
  };

  const deleteHandler = (id) => {
    if (window.confirm("Are you sure you want to delete this song?")) {
      deleteSong(id);
    }
  };

  return (
    <div className="min-h-screen bg-[#212121] text-white p-8">
      <Link
        to="/"
        className="bg-green-500 text-white font-bold py-2 px-4 rounded-full"
      >
        Go to Home Page
      </Link>

      <h2 className="text-2xl font-bold mb-6 mt-6">Add Album</h2>
      <form
        onSubmit={addAlbumHandler}
        className="bg-[#181818] p-6 rounded-lg shadow-lg"
      >
        <input
          type="text"
          placeholder="Title"
          className="auth-input mb-4"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Description"
          className="auth-input mb-4"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />
        <input
          type="file"
          accept="image/*"
          className="auth-input mb-4"
          onChange={handleAlbumFileChange}
          required
        />
        <button
          disabled={loading}
          className="auth-btn"
          style={{ width: "100px" }}
        >
          {loading ? "Please wait..." : "Add"}
        </button>
      </form>

      <h2 className="text-2xl font-bold mb-6 mt-6">Add Songs</h2>
      <form
        onSubmit={addSongHandler}
        className="bg-[#181818] p-6 rounded-lg shadow-lg"
      >
        <input
          type="text"
          placeholder="Title"
          className="auth-input mb-4"
          value={songTitle}
          onChange={(e) => setSongTitle(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Description"
          className="auth-input mb-4"
          value={songDescription}
          onChange={(e) => setSongDescription(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Singer"
          className="auth-input mb-4"
          value={singer}
          onChange={(e) => setSinger(e.target.value)}
          required
        />
        <select
          className="auth-input mb-4"
          value={selectedAlbum}
          onChange={(e) => setSelectedAlbum(e.target.value)}
        >
          <option value="">Choose Album</option>
          {albums.map((alb) => (
            <option value={alb._id} key={alb._id}>
              {alb.title}
            </option>
          ))}
        </select>
        <input
          type="file"
          accept="audio/*"
          className="auth-input mb-4"
          onChange={handleSongFileChange}
          required
        />
        <button
          disabled={loading}
          className="auth-btn"
          style={{ width: "100px" }}
        >
          {loading ? "Please wait..." : "Add"}
        </button>
      </form>

      <div className="mt-8">
        <h3 className="text-xl font-semibold mb-4">Added Songs</h3>
        <div className="flex flex-wrap gap-4">
          {songs.map((song) => (
            <div
              key={song._id}
              className="bg-[#181818] p-4 rounded-lg shadow-md w-52"
            >
              {song.thumbnail ? (
                <img
                  src={song.thumbnail.url}
                  alt=""
                  className="w-full h-52 mb-2"
                />
              ) : (
                <>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleThumbnailChange(song._id, e)}
                    className="mb-2"
                    data-song-id={song._id}
                  />
                  <button
                    onClick={() => addThumbnailHandler(song._id)}
                    className="bg-green-500 text-white px-2 py-1 rounded mb-2"
                  >
                    Add Thumbnail
                  </button>
                </>
              )}
              <h4 className="text-lg font-bold">{song.title}</h4>
              <h4 className="text-sm text-gray-500">{song.singer}</h4>
              <h4 className="text-sm text-gray-500">{song.description}</h4>
              <button
                onClick={() => deleteHandler(song._id)}
                className="px-3 py-1 bg-red-500 text-white rounded mt-2"
              >
               delete <MdDelete />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Admin;