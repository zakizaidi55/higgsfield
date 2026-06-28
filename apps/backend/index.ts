import express from "express";
import { prisma } from "./db";
import { password } from "bun";
import { CreateAvatarSchema } from "./types";

const app = express();

app.use(express.json());


app.post("/api/v1/signup", async (req, res) => {
  const user = await prisma.user.create({
    data : {
        username: req.body.username,
        password: req.body.password
    }
  })
  res.json({
    id: user.id
  });
});

app.post("/api/v1/signin", (req, res) => {
  const {success, data} = CreateAvatarSchema.safeParse(req.body);
  if(!success) {
    res.status(411).json({
      message: "Incorrect"
    })

    return
  }

  

  res.json({});
});

app.post("/api/v1/avatar", (req, res) => {
  res.json({});
});

app.get("/api/v1/avatar/:avatarId", (req, res) => {
  res.json({});
});

app.get("/api/v1/avatars", (req, res) => {
  res.json({});
});

app.post("/api/v1/video", (req, res) => {
  res.json({});
});

app.get("/api/v1/video/:videoId", (req, res) => {
  res.json({});
});

app.get("/api/v1/videos", (req, res) => {
  res.json({});
});


app.get("/api/v1/me", (req, res) => {
  res.json({});
});


app.get("/api/v1/models", (req, res) => {
  res.json({});
});

app.listen(3000);