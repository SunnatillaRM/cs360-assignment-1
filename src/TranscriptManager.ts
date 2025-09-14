export type StudentID = number;
export type Student = { studentID: number; studentName: string };
export type Course = string;
export type Grade = number;
export type CourseGrade = { course: Course; grade: Grade };
export type Transcript = { student: Student; grades: CourseGrade[] };

let students: Map<StudentID, Transcript> = new Map();
let nextID: number = 1;

export function initialize() {
  students.clear();
  nextID = 1;
  students.set(nextID, { student: { studentID: nextID, studentName: "Alice" }, grades: [] }); nextID++;
  students.set(nextID, { student: { studentID: nextID, studentName: "Bob" }, grades: [] }); nextID++;
  students.set(nextID, { student: { studentID: nextID, studentName: "Alice" }, grades: [] }); nextID++;
}

export function getAll(): Transcript[] {
  return Array.from(students.values());
}

export function addStudent(name: string): StudentID {
  const id = nextID++;
  students.set(id, { student: { studentID: id, studentName: name }, grades: [] });
  return id;
}

export function getTranscript(id: StudentID): Transcript | undefined {
  return students.get(id);
}

export function getStudentIDs(name: string): StudentID[] {
  return Array.from(students.values())
    .filter(t => t.student.studentName === name)
    .map(t => t.student.studentID);
}

export function deleteStudent(id: StudentID) {
  if (!students.delete(id)) {
    throw new Error(`No student with id=${id}`);
  }
}

export function addGrade(id: StudentID, course: Course, grade: Grade) {
  const transcript = students.get(id);
  if (!transcript) throw new Error(`No student with id=${id}`);
  if (transcript.grades.find(g => g.course === course)) {
    throw new Error(`Grade already exists for course ${course}`);
  }
  transcript.grades.push({ course, grade });
}

export function getGrade(id: StudentID, course: Course): Grade {
  const transcript = students.get(id);
  if (!transcript) throw new Error(`No student with id=${id}`);
  const g = transcript.grades.find(x => x.course === course);
  if (!g) throw new Error(`No grade for course ${course}`);
  return g.grade;
}
