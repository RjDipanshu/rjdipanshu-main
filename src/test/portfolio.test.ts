import { describe, it, expect } from "vitest";
import fs from "node:fs";
import path from "node:path";
import {
  personalInfo,
  aboutContent,
  skills,
  projects,
  experience,
  certifications,
} from "@/data/portfolio";

const publicDir = path.resolve(__dirname, "../../public");

describe("portfolio data integrity", () => {
  it("has complete personalInfo and valid resumeUrl file", () => {
    expect(personalInfo.name).toBe("Dipanshu Raj");
    expect(personalInfo.email).toContain("@");
    expect(personalInfo.github).toContain("RjDipanshu");
    const resumeFile = path.join(publicDir, personalInfo.resumeUrl.replace(/^\//, ""));
    expect(fs.existsSync(resumeFile)).toBe(true);
  });

  it("has updated summary and education details", () => {
    expect(aboutContent.summary.length).toBeGreaterThan(50);
    expect(aboutContent.education.cgpa).toBe("7.42");
    expect(aboutContent.educationHistory).toHaveLength(3);
    expect(aboutContent.educationHistory[1].degree).toContain("Class XII");
    expect(aboutContent.educationHistory[1].score).toBe("85.6%");
    expect(aboutContent.educationHistory[2].degree).toContain("Class X");
    expect(aboutContent.educationHistory[2].score).toBe("70%");
    expect(aboutContent.highlights.length).toBeGreaterThanOrEqual(4);
  });

  it("has expected skill categories", () => {
    expect(Object.keys(skills)).toEqual([
      "Programming Languages",
      "Frontend Technologies",
      "Backend & Databases",
      "AI & Machine Learning",
      "Cloud & DevOps",
      "Tools & Platforms",
    ]);
  });

  it("displays exactly the 4 requested featured projects", () => {
    const featured = projects.filter((p) => p.featured);
    expect(featured).toHaveLength(4);
    const titles = featured.map((p) => p.title);
    expect(titles[0]).toContain("HireHub AI");
    expect(titles[1]).toContain("ParkEase");
    expect(titles[2]).toContain("RAG");
    expect(titles[3]).toContain("LifeOS AI Intelligence");
  });

  it("includes Winter AI, Summer AI, Java Full Stack Developer, and previous experience", () => {
    const titles = experience.map((e) => e.title);
    expect(titles.some((t) => t.includes("Summer"))).toBe(true);
    expect(titles.some((t) => t.includes("Winter"))).toBe(true);
    expect(titles.some((t) => t.includes("Java Full Stack Developer"))).toBe(true);
    expect(titles.some((t) => t.includes("Operations Training"))).toBe(true);
  });

  it("includes Udemy Java certificate and all previous certificates with valid files", () => {
    expect(certifications).toHaveLength(6);
    const javaCert = certifications.find((c) => c.name.includes("JAVA Programming"));
    expect(javaCert).toBeDefined();
    expect(javaCert?.certificateUrl).toBe("/certificates/java-programming-udemy.jpg");

    for (const cert of certifications) {
      if (cert.certificateUrl) {
        const certFile = path.join(publicDir, cert.certificateUrl.replace(/^\//, ""));
        expect(fs.existsSync(certFile)).toBe(true);
      }
    }
  });
});
