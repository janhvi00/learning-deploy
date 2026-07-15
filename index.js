const express = require("express");
require("dotenv").config();

const app = express();

const port = 4000;

const githubData = {
  login: "janhvi00",
  id: 186400447,
  node_id: "U_kgDOCxw-vw",
  avatar_url: "https://avatars.githubusercontent.com/u/186400447?v=4",
  gravatar_id: "",
  url: "https://api.github.com/users/janhvi00",
  html_url: "https://github.com/janhvi00",
  followers_url: "https://api.github.com/users/janhvi00/followers",
  following_url: "https://api.github.com/users/janhvi00/following{/other_user}",
  gists_url: "https://api.github.com/users/janhvi00/gists{/gist_id}",
  starred_url: "https://api.github.com/users/janhvi00/starred{/owner}{/repo}",
  subscriptions_url: "https://api.github.com/users/janhvi00/subscriptions",
  organizations_url: "https://api.github.com/users/janhvi00/orgs",
  repos_url: "https://api.github.com/users/janhvi00/repos",
  events_url: "https://api.github.com/users/janhvi00/events{/privacy}",
  received_events_url: "https://api.github.com/users/janhvi00/received_events",
  type: "User",
  user_view_type: "public",
  site_admin: false,
  name: "Janhvi",
  company: null,
  blog: "",
  location: null,
  email: null,
  hireable: null,
  bio: "Engineering student with a keen interest in web development.",
  twitter_username: null,
  public_repos: 20,
  public_gists: 0,
  followers: 1,
  following: 3,
  created_at: "2024-10-26T14:21:17Z",
  updated_at: "2026-07-15T21:19:25Z",
};

app.get("/", (req, res) => {
  //kya request daalne par kya response aayega // callback
  res.send("Hello World");
});

app.get("/github", (req, res) => {
  res.send("janhvi00");
});

app.get("/linkdln", (req, res) => {
  res.send("<h1>Here is my Linkdln</h1>");
});

app.get("/login", (req, res) => {
  res.send("<h2>Kindly Login here</h2>");
});

app.get("/githubapi", (req, res) => {
    console.log("Github API route hit");
    res.send(githubData);
});

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on ${process.env.PORT}`);
});
