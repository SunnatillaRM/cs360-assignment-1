import express from "express";
import cors from "cors";
import * as db from "./TranscriptManager";

const app = express();
const port = 4001;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

db.initialize();

app.get("/transcripts", (req, res) => {
  res.send(db.getAll());
});

app.post("/transcripts", (req, res) => {
  const name = req.body.name;
  const id = db.addStudent(name);
  res.send({ studentID: id });
});

app.get("/transcripts/:id", (req, res) => {
  const transcript = db.getTranscript(Number(req.params.id));
  if (!transcript) {
    res.status(404).send("Not found");
  } else {
    res.send(transcript);
  }
});

app.delete("/transcripts/:id", (req, res) => {
  try {
    db.deleteStudent(Number(req.params.id));
    res.sendStatus(200);
  } catch (e) {
    res.status(404).send((e as Error).message);
  }
});

app.get("/studentids", (req, res) => {
  const name = req.query.name as string;
  res.send(db.getStudentIDs(name));
});

app.post("/transcripts/:id/:course", (req, res) => {
  try {
    db.addGrade(Number(req.params.id), req.params.course, Number(req.body.grade));
    res.sendStatus(200);
  } catch (e) {
    res.status(400).send((e as Error).message);
  }
});

app.get("/transcripts/:id/:course", (req, res) => {
  try {
    const grade = db.getGrade(Number(req.params.id), req.params.course);
    res.send({ studentID: Number(req.params.id), course: req.params.course, grade });
  } catch (e) {
    res.status(404).send((e as Error).message);
  }
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
