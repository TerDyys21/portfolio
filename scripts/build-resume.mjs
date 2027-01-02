// Creates public/resume.pdf from src/content/portfolio.ts. Run: npm run resume
import { createWriteStream } from "node:fs";
import PDFDocument from "pdfkit";
import { portfolio } from "../src/content/portfolio.ts";

const OUTPUT = "public/resume.pdf";
const MARGIN = 44;
const PHOTO_SIZE = 92;
const LABEL_WIDTH = 140;
// All text is black; only the rules between sections are gray.
const color = { text: "#000000", line: "#c9d1dc" };

const { profile, resume, education, skills, projects, activities } = portfolio;

const doc = new PDFDocument({
  size: "A4",
  margin: MARGIN,
  info: { Title: `${resume.name} - Resume`, Author: resume.name },
});
doc.pipe(createWriteStream(OUTPUT));

const contentWidth = doc.page.width - MARGIN * 2;
const bottom = () => doc.page.height - MARGIN;

const bold = (size) => doc.font("Helvetica-Bold").fontSize(size).fillColor(color.text);
const regular = (size = 10) => doc.font("Helvetica").fontSize(size).fillColor(color.text);

function keepTogether(height) {
  if (doc.y + height > bottom()) doc.addPage();
}

function section(title) {
  keepTogether(70);
  doc.moveDown(0.7);
  bold(12).text(title, MARGIN);
  const y = doc.y + 3;
  doc.moveTo(MARGIN, y).lineTo(MARGIN + contentWidth, y).lineWidth(0.8).strokeColor(color.line).stroke();
  doc.y = y + 8;
}

function bullets(items) {
  for (const item of items) {
    const y = doc.y;
    regular().text("•", MARGIN + 6, y, { lineBreak: false });
    regular().text(item, MARGIN + 20, y, { width: contentWidth - 20, lineGap: 2 });
  }
  doc.x = MARGIN;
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
bold(25).text(resume.name, MARGIN, headerTop + 6, { width: headerWidth });
regular(12).text(profile.title, { width: headerWidth });
doc.moveDown(0.5);

// Details that are still empty are left out, so the PDF never shows blanks.
const contact = [profile.location, profile.phone, profile.email].filter(Boolean).join("   |   ");
if (contact) regular(10).text(contact, { width: headerWidth });
for (const url of [resume.portfolioUrl, profile.githubUrl].filter(Boolean)) {
  regular(10).text(url.replace(/^https?:\/\/(www\.)?/, ""), {
    width: headerWidth,
    link: url,
  });
}
doc.y = Math.max(doc.y, resume.photo ? headerTop + PHOTO_SIZE : 0);
doc.x = MARGIN;

section("Career objective");
regular().text(resume.summary, { width: contentWidth, lineGap: 2.5 });

section("Education");
bold(11).text(education.degree);
regular().text(education.school, { lineGap: 2 });
regular(10).text(
  `Academic year ${education.academicYear}   |   Expected graduation: ${education.expectedGraduation}`,
);
if (education.achievements.length > 0) {
  doc.moveDown(0.4);
  bullets(education.achievements);
}

if (resume.previousSchools.length > 0) doc.moveDown(0.3);
for (const { level, school } of resume.previousSchools) {
  regular().text(`${level}: ${school}`, MARGIN, doc.y, { lineGap: 2 });
}

section("Technical skills");
for (const { title, skills: all } of skills) {
  const items = all.filter((skill) => !skill.websiteOnly);
  const y = doc.y;
  bold(10.5).text(title, MARGIN, y, { width: LABEL_WIDTH + 20 });
  const afterLabel = doc.y;
  regular().text(items.map(({ name }) => name).join(", "), MARGIN + LABEL_WIDTH + 20, y, {
    width: contentWidth - LABEL_WIDTH - 20,
  });
  doc.y = Math.max(afterLabel, doc.y) + 3.5;
  doc.x = MARGIN;
}

section("Projects");
projects.forEach(({ name, subtitle, description, technologies, features, githubUrl }, index) => {
  keepTogether(110);
  if (index > 0) doc.moveDown(0.8);
  bold(11).text(name, MARGIN);
  if (subtitle) regular(10).text(subtitle, { width: contentWidth, lineGap: 2 });
  doc.moveDown(0.25);
  regular().text(description, { width: contentWidth, lineGap: 2 });
  doc.moveDown(0.25);
  bullets(features);
  doc.moveDown(0.25);
  bold(10).text("Built with: ", { continued: true });
  regular(10).text(technologies.join(", "));
  if (githubUrl) regular(10).text(githubUrl, { link: githubUrl });
});

// Academic projects already appear under Projects.
const experience = activities.filter(({ icon, entries }) => icon !== "academic" && entries.length);
if (experience.length > 0) {
  section("Experience and activities");
  for (const { title: group, entries } of experience) {
    bold(10.5).text(group);
    for (const { title, organization, date, description } of entries) {
      keepTogether(50);
      bold(10.5).text(title);
      const details = [organization, date].filter(Boolean).join("   |   ");
      if (details) regular(10).text(details);
      if (description) regular().text(description, { width: contentWidth, lineGap: 2 });
      doc.moveDown(0.4);
    }
  }
}

if (resume.strengths.length > 0) {
  section("Strengths");
  bullets(resume.strengths);
}

if (education.certifications.length > 0) {
  section("Certifications");
  bullets(education.certifications);
}

doc.end();
console.log(`Created ${OUTPUT}`);
if (!profile.email) console.log("Note: there is no email in portfolio.ts yet, so the resume has none.");
