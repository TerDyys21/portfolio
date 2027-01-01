// Creates the resume PDF from src/content/portfolio.ts.
//   npm run resume        public/resume.pdf, the version anyone can download from the site
//   npm run resume:print  private/resume-print.pdf, which adds the photo and private/personal-details.json
// The private folder is never uploaded. Details that are still empty are left out.
import { createWriteStream, existsSync, readFileSync } from "node:fs";
import PDFDocument from "pdfkit";
import { portfolio } from "../src/content/portfolio.ts";

const isPrint = process.argv.includes("--print");
const OUTPUT = isPrint ? "private/resume-print.pdf" : "public/resume.pdf";
const DETAILS = "private/personal-details.json";
const MARGIN = 48;
// Fits a printed 2x2 inch photo (72 points per inch).
const PHOTO_SIZE = 146;
const SIZE = 10;

const { profile, resume, education, skills, projects, activities } = portfolio;
const personal = isPrint && existsSync(DETAILS) ? JSON.parse(readFileSync(DETAILS, "utf8")) : {};

// The public version has an empty box where a printed photo can be attached.
const photo = isPrint ? resume.photo : "";

const doc = new PDFDocument({
  size: "A4",
  margin: MARGIN,
  info: { Title: `${resume.name} - Resume`, Author: resume.name },
});
doc.pipe(createWriteStream(OUTPUT));

const contentWidth = doc.page.width - MARGIN * 2;
const photoBottom = MARGIN + PHOTO_SIZE + 6;
/** Text and rules stay clear of the photo box while they are beside it. */
const widthHere = () => (doc.y < photoBottom ? contentWidth - PHOTO_SIZE - 24 : contentWidth);

const bold = (size = SIZE) => doc.font("Helvetica-Bold").fontSize(size).fillColor("#000000");
const regular = (size = SIZE) => doc.font("Helvetica").fontSize(size).fillColor("#000000");

function rule() {
  const y = doc.y + 1;
  doc.moveTo(MARGIN, y).lineTo(MARGIN + widthHere(), y).lineWidth(0.8).strokeColor("#000000").stroke();
  doc.y = y + 6;
}

function section(title) {
  if (doc.y + 50 > doc.page.height - MARGIN) doc.addPage();
  doc.y += 9;
  bold(10.5).text(title.toUpperCase(), MARGIN, doc.y, { width: widthHere() });
  rule();
}

/** Each item is a list of lines; the first one gets the bullet. */
function bullets(items) {
  for (const lines of items) {
    regular().text("•", MARGIN + 10, doc.y, { lineBreak: false });
    for (const line of lines) {
      regular().text(line, MARGIN + 26, doc.y, { width: widthHere() - 26, lineGap: 1.5 });
    }
  }
  doc.x = MARGIN;
}

function schools(title, entries) {
  if (entries.length === 0) return;
  section(title);
  bullets(entries.map(({ school, years, address }) => [school, years, address].filter(Boolean)));
}

const photoX = MARGIN + contentWidth - PHOTO_SIZE;
if (photo) {
  doc.image(`public${photo}`, photoX, MARGIN, { width: PHOTO_SIZE, height: PHOTO_SIZE });
}
doc.rect(photoX, MARGIN, PHOTO_SIZE, PHOTO_SIZE).lineWidth(0.8).strokeColor("#000000").stroke();
bold(17).text(resume.name.toUpperCase(), MARGIN, MARGIN, { width: widthHere() });
const phone = profile.phone || personal.phone;
regular(9.5).text([phone, profile.email, profile.location].filter(Boolean).join("  |  "), {
  width: widthHere(),
});
doc.y += 4;

section("Objectives");
regular().text(resume.summary, MARGIN, doc.y, { width: widthHere(), lineGap: 1.5 });

const fields = ["Age", "Sex", "Birthday", "Civil Status", "Weight", "Height", "Citizenship", "Religion"];
const filled = fields.filter((field) => personal[field]);
if (filled.length > 0) {
  section("Personal information");
  bullets(filled.map((field) => [`${field}: ${personal[field]}`]));
}

section("Skills");
bullets(skills.map(({ title, skills: items }) => [`${title}: ${items.map(({ name }) => name).join(", ")}`]));

section("Projects");
bullets(
  projects.map(({ name, subtitle, technologies }) => [
    [name, subtitle].filter(Boolean).join(" - "),
    `Built with ${technologies.join(", ")}`,
  ]),
);

// Academic projects already appear under Projects.
const experience = activities.filter(({ icon, entries }) => icon !== "academic" && entries.length);
for (const { title: group, entries } of experience) {
  section(group);
  bullets(
    entries.map(({ title, organization, date, description }) =>
      [title, organization, date, description].filter(Boolean),
    ),
  );
}

schools("Primary education", resume.primaryEducation);
schools("Secondary education", resume.secondaryEducation);
section("Tertiary education");
bullets([
  [
    education.school,
    education.degree,
    `Academic year ${education.academicYear}, expected graduation ${education.expectedGraduation}`,
    ...education.achievements,
  ],
]);

if (education.certifications.length > 0) {
  section("Certifications");
  bullets(education.certifications.map((certification) => [certification]));
}

doc.y += 10;
rule();
bold().text("I hereby certify that the above information is true and correct to the best of my knowledge.", {
  width: contentWidth,
});

doc.end();
console.log(`Created ${OUTPUT}`);
