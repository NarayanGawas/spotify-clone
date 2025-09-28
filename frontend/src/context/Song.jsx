import axios from "../config/axios.js";
import { createContext, useContext, useEffect, useState } from "react";
import toast from "react-hot-toast";

const SongContext = createContext();

export const SongProvider = ({ children }) => {
  const [songs, setSongs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [songLoading, setSongLoading] = useState(true);
  const [albums, setAlbums] = useState([]);
  const [selectedSong, setSelectedSong] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [song, setSong] = useState([]);
  const [index, setIndex] = useState(0);
  const [albumSong, setAlbumSong] = useState([]);
  const [albumData, setAlbumData] = useState([]);

  // Fetch all songs
  async function fetchSongs() {
    try {
      const { data } = await axios.get("/api/song/all");
      console.log("Songs fetched:", data);
      setSongs(data);
      if (data.length > 0) setSelectedSong(data[0]._id);
      setIsPlaying(false);
    } catch (error) {
      console.error("Error fetching songs:", error);
      setSongs([]);
    }
  }

  // Fetch single song
  async function fetchSingleSong() {
    if (!selectedSong) return;
    try {
      const { data } = await axios.get("/api/song/single/" + selectedSong);
      console.log("Single song fetched:", data);
      setSong(data);
    } catch (error) {
      console.error("Error fetching single song:", error);
      setSong(null);
    }
  }

  // Add Album
  async function addAlbum(formData) {
    setLoading(true);
    try {
      const { data } = await axios.post("/api/song/album/new", formData);
      toast.success(data.message);
      fetchAlbums();
      setLoading(false);
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong");
      setLoading(false);
    }
  }

  // Add Song
  async function addSong(formData) {
    setLoading(true);
    try {
      const { data } = await axios.post("/api/song/new", formData);
      toast.success(data.message);
      fetchSongs();
      setLoading(false);
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong");
      setLoading(false);
    }
  }

  // Add Thumbnail
  async function addThumbnail(id, formData) {
    setLoading(true);
    try {
      const { data } = await axios.post("/api/song/thumbnail/" + id, formData);
      toast.success(data.message);
      fetchSongs(); // refresh song list to show thumbnail
      setLoading(false);
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong");
      setLoading(false);
    }
  }

  // Delete song
  async function deleteSong(id) {
    try {
      const { data } = await axios.delete("/api/song/" + id);
      toast.success(data.message);
      fetchSongs();
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong");
    }
  }

  // Fetch albums
  async function fetchAlbums() {
    try {
      const { data } = await axios.get("/api/song/album/all");
      setAlbums(data);
    } catch (error) {
      console.log(error);
    }
  }

  // Next/Prev music
  function nextMusic() {
    if (index === songs.length - 1) {
      setIndex(0);
      setSelectedSong(songs[0]._id);
    } else {
      setIndex(index + 1);
      setSelectedSong(songs[index + 1]._id);
    }
  }

  function prevMusic() {
    if (index === 0) return;
    setIndex(index - 1);
    setSelectedSong(songs[index - 1]._id);
  }

  // Fetch songs for a specific album
  async function fetchAlbumSong(id) {
    try {
      const { data } = await axios.get("/api/song/album/" + id);
      setAlbumSong(data.songs);
      setAlbumData(data.album);
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    fetchSongs();
    fetchAlbums();
  }, []);

  return (
    <SongContext.Provider
      value={{
        songs,
        addAlbum,
        addSong,
        addThumbnail,
        deleteSong,
        loading,
        songLoading,
        albums,
        fetchSingleSong,
        song,
        setSelectedSong,
        selectedSong,
        isPlaying,
        setIsPlaying,
        nextMusic,
        prevMusic,
        fetchAlbumSong,
        albumSong,
        albumData,
      }}
    >
      {children}
    </SongContext.Provider>
  );
};

export const SongData = () => useContext(SongContext);
