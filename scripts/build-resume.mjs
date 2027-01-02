// Creates public/resume.pdf from src/content/portfolio.ts. Run: npm run resume
import { createWriteStream, existsSync, readFileSync } from "node:fs";
import PDFDocument from "pdfkit";
import { portfolio } from "../src/content/portfolio.ts";

const OUTPUT = "public/resume.pdf";
// Age, birthday and similar details. The file stays on this computer, but the PDF made from it is public.
const PERSONAL_DETAILS = "private/personal-details.json";
const MARGIN = 56;
const PHOTO_SIZE = 96;
const LABEL_WIDTH = 130;
const TEXT_SIZE = 11;
const BLACK = "#000000";

const { profile, resume, education } = portfolio;
const personalDetails = existsSync(PERSONAL_DETAILS)
  ? Object.entries(JSON.parse(readFileSync(PERSONAL_DETAILS, "utf8"))).filter(
      ([label, text]) => text && label !== "phone",
    )
  : [];

const doc = new PDFDocument({
  size: "A4",
  margin: MARGIN,
  info: { Title: `${resume.name} - Resume`, Author: resume.name },
});
doc.pipe(createWriteStream(OUTPUT));

const contentWidth = doc.page.width - MARGIN * 2;

const bold = (size = TEXT_SIZE) => doc.font("Helvetica-Bold").fontSize(size).fillColor(BLACK);
const regular = () => doc.font("Helvetica").fontSize(TEXT_SIZE).fillColor(BLACK);

function section(title) {
  doc.moveDown(1.1);
  bold(12.5).text(title, MARGIN);
  const y = doc.y + 3;
  doc.moveTo(MARGIN, y).lineTo(MARGIN + contentWidth, y).lineWidth(0.8).strokeColor(BLACK).stroke();
  doc.y = y + 8;
}

function row(label, text) {
  const y = doc.y;
  bold().text(label, MARGIN, y, { width: LABEL_WIDTH });
  const afterLabel = doc.y;
  regular().text(text, MARGIN + LABEL_WIDTH, y, { width: contentWidth - LABEL_WIDTH, lineGap: 2 });
  doc.y = Math.max(afterLabel, doc.y) + 4;
}

// Header
const headerTop = doc.y;
const headerWidth = resume.photo ? contentWidth - PHOTO_SIZE - 20 : contentWidth;
if (resume.photo) {
  doc.image(`public${resume.photo}`, MARGIN + contentWidth - PHOTO_SIZE, headerTop, {
    width: PHOTO_SIZE,
    height: PHOTO_SIZE,
  });
}
bold(24).text(resume.name, MARGIN, headerTop + 8, { width: headerWidth });
doc.moveDown(0.3);
for (const line of [profile.location, profile.phone, profile.email].filter(Boolean)) {
  regular().text(line, { width: headerWidth, lineGap: 2 });
}
regular().text(resume.portfolioUrl.replace("https://", ""), { width: headerWidth, link: resume.portfolioUrl });
doc.y = Math.max(doc.y, resume.photo ? headerTop + PHOTO_SIZE : 0);

section("Objective");
regular().text(resume.summary, MARGIN, doc.y, { width: contentWidth, lineGap: 3 });

if (personalDetails.length > 0) {
  section("Personal information");
  for (const [label, text] of personalDetails) row(label, text);
}

section("Skills");
for (const { label, text } of resume.skills) row(label, text);

section("Projects");
for (const { label, text } of resume.projects) row(label, text);

section("Education");
row(
  "College",
  `${education.school}\n${education.degree}\nExpected graduation: ${education.expectedGraduation}`,
);
for (const { label, text } of resume.previousSchools) row(label, text);

doc.end();
console.log(`Created ${OUTPUT}`);
if (personalDetails.length === 0) {
  console.log(`Note: ${PERSONAL_DETAILS} was not found, so the resume has no personal information.`);
}
