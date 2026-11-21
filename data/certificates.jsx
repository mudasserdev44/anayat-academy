// ============================================================
//  CERTIFICATES DATA  -  add new years / certificates here
// ============================================================
//  Google Drive link: paste it in any format, e.g.
//  https://drive.google.com/file/d/FILE_ID/view?usp=sharing
//  (The file's sharing must be set to "Anyone with the link - Viewer")
//
//  To add a new year, just create a new block like 2027: [ ... ] below.
// ============================================================

export const CERTIFICATES = {
  2026: [
    { title: "Muhammad Hassan", course: "Basic Computer Course", drive: "https://drive.google.com/file/d/1HDkJV43RvL7IcQsqsLkn56-t7zeIpusf/view?usp=sharing" },
    { title: "Fatima Bilal", course: "Basic Course With Python", drive: "https://drive.google.com/file/d/1N2hIgmPHcuyqd7Imfx5LjFj-bfsPs6j4/view?usp=sharing" },
    { title: "Mohid Bilal", course: "Basic Course With Python", drive: "https://drive.google.com/file/d/1Hf1-PG1nPUiXIG-NPoInVBoH27P8z_xL/view?usp=sharing" },
    { title: "Muhammad Hassan", course: "MERN Stack With AI", drive: "https://drive.google.com/file/d/1mC-tPMExz2T4hVTnBgl74Fe3hr-2ghjA/view?usp=sharing" },
  ],

  // 2027: [
  //   { title: "Student Name", course: "Course Name", drive: "https://drive.google.com/file/d/ID/view" },
  // ],
};

// Extracts the file ID from a Drive link
export const getDriveId = (url) =>
  url.match(/\/d\/([\w-]+)/)?.[1] || url.match(/[?&]id=([\w-]+)/)?.[1] || url;

// Drive's own resized thumbnail (light + fast). w = width in px
export const driveImg = (url, w = 600) =>
  `https://drive.google.com/thumbnail?id=${getDriveId(url)}&sz=w${w}`;