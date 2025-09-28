import TryCatch from "../utils/TryCatch.js";
import getDataurl from "../utils/urlGenerator.js";
import cloudinary from "cloudinary";
import { Album } from "../models/Album.js";
import { Song } from "../models/Song.js";

export const createAlbum = TryCatch(async (req, res) => {
    if (req.user.role !== "admin") {
        return res.status(403).json({ message: "You are not admin" });
    }

    const { title, description } = req.body;

    if (!title || !description) {
        return res.status(400).json({ message: "Title and description are required" });
    }

    if (!req.files || !req.files.thumbnail) {
        return res.status(400).json({ message: "Thumbnail file is required" });
    }

    const file = req.files.thumbnail[0];
    const fileUrl = getDataurl(file);

    const cloud = await cloudinary.v2.uploader.upload(fileUrl.content);

    await Album.create({
        title,
        description,
        thumbnail: {
            id: cloud.public_id,
            url: cloud.secure_url,
        },
    });

    res.status(201).json({ message: "Album added successfully" });
});

export const getAllAlbums = TryCatch(async (req, res) => {
    const albums = await Album.find();
    res.json(albums);
});

export const addSong = TryCatch(async (req, res) => {
    if (req.user.role !== "admin") {
        return res.status(403).json({ message: "You are not admin" });
    }

    const { title, description, singer, album } = req.body;

    if (!req.files || !req.files.audio) {
        return res.status(400).json({ message: "Audio file is required" });
    }

    const file = req.files.audio[0];
    const fileUrl = getDataurl(file);

    const cloud = await cloudinary.v2.uploader.upload(fileUrl.content, {
        resource_type: "video",
    });

    await Song.create({
        title,
        description,
        singer,
        audio: {
            id: cloud.public_id,
            url: cloud.secure_url,
        },
        album,
    });

    res.json({ message: "Song added successfully" });
});

export const addThumbnail = TryCatch(async (req, res) => {
    if (req.user.role !== "admin") {
        return res.status(403).json({ message: "You are not admin" });
    }

    if (!req.files || !req.files.thumbnail) {
        return res.status(400).json({ message: "Thumbnail file is required" });
    }

    const file = req.files.thumbnail[0];
    const fileUrl = getDataurl(file);

    const cloud = await cloudinary.v2.uploader.upload(fileUrl.content);

    await Song.findByIdAndUpdate(
        req.params.id,
        {
            thumbnail: {
                id: cloud.public_id,
                url: cloud.secure_url,
            },
        },
        { new: true }
    );

    res.json({ message: "Thumbnail added successfully" });
});

export const getAllSongs = TryCatch(async (req, res) => {
    const songs = await Song.find();
    res.json(songs);
});

export const getAllSongsByAlbum = TryCatch(async (req, res) => {
    const album = await Album.findById(req.params.id);
    const songs = await Song.find({ album: req.params.id });

    res.json({ album, songs });
});


export const deleteSong = TryCatch(async (req, res) => {
    if (req.user.role !== "admin") {
        return res.status(403).json({ message: "You are not admin" });
    }

    const song = await Song.findById(req.params.id);
    if (!song) {
        return res.status(404).json({ message: "Song not found" });
    }

    await song.deleteOne();
    res.json({ message: "Song Deleted" });
});


export const getSingleSong = TryCatch(async (req, res) => {
  const song = await Song.findById(req.params.id);

  res.json(song);
});