#!/usr/bin/env python3
"""Refresh generated portfolio data from the public resume and GitHub profile."""

from __future__ import annotations

import hashlib
import json
import re
import sys
import urllib.error
import urllib.request
from pathlib import Path
from typing import Any

import pdfplumber


ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "src" / "lib" / "generated-portfolio.json"
GITHUB_USERNAME = "Flamekaiser17"
DRIVE_FILE_ID = "15sQ286lUjxm3-0mIaG9f0yezuBBDz367"
RESUME_URL = (
    f"https://drive.google.com/uc?export=download&id={DRIVE_FILE_ID}"
)
SECTION_HEADERS = {
    "summary",
    "education",
    "technical skills",
    "skills",
    "projects",
    "experience",
    "leadership / extracurricular",
    "leadership & extracurricular",
    "certifications",
    "certification",
    "certificates",
    "certifications & awards",
    "certificates & awards",
}


def fetch(url: str, accept: str = "*/*") -> bytes:
    request = urllib.request.Request(
        url,
        headers={"User-Agent": "portfolio-resume-sync/1.0", "Accept": accept},
    )
    with urllib.request.urlopen(request, timeout=30) as response:
        return response.read()


def clean_line(line: str) -> str:
    return re.sub(r"\s+", " ", line).strip()


def split_commas(value: str) -> list[str]:
    parts: list[str] = []
    start = 0
    depth = 0
    for index, character in enumerate(value):
        if character == "(":
            depth += 1
        elif character == ")":
            depth = max(0, depth - 1)
        elif character == "," and depth == 0:
            parts.append(clean_line(value[start:index]))
            start = index + 1
    parts.append(clean_line(value[start:]))
    return [part for part in parts if part]


def extract_resume(pdf_path: Path | None) -> tuple[str, str]:
    if pdf_path is None:
        pdf_bytes = fetch(RESUME_URL)
        resume_hash = hashlib.sha256(pdf_bytes).hexdigest()
        import io

        source: Any = io.BytesIO(pdf_bytes)
    else:
        pdf_bytes = pdf_path.read_bytes()
        resume_hash = hashlib.sha256(pdf_bytes).hexdigest()
        source = pdf_path

    with pdfplumber.open(source) as pdf:
        pages = [page.extract_text(layout=True) or "" for page in pdf.pages]
    text = "\n".join(pages)
    if not text.strip():
        raise ValueError("The resume PDF contains no extractable text.")
    return text, resume_hash


def sections_from(text: str) -> dict[str, list[str]]:
    sections: dict[str, list[str]] = {}
    bullet_indents: dict[str, int] = {}
    current: str | None = None
    for raw_line in text.splitlines():
        line = clean_line(raw_line)
        if not line:
            continue
        normalized = line.lower().rstrip(":")
        if normalized in SECTION_HEADERS:
            current = normalized
            sections.setdefault(current, [])
        elif (
            current in {"projects", "experience", "leadership / extracurricular", "leadership & extracurricular"}
            and raw_line[:1].isspace()
            and sections.get(current)
            and sections[current][-1].startswith(("–", "—", "-"))
            and not line.startswith(("–", "—", "-"))
            and len(raw_line) - len(raw_line.lstrip()) > bullet_indents.get(current, 0)
        ):
            sections[current][-1] = clean_line(f"{sections[current][-1]} {line}")
        elif current is not None:
            sections[current].append(line)
        if current and line.startswith(("–", "—", "-")):
            bullet_indents[current] = len(raw_line) - len(raw_line.lstrip())
    return sections


def parse_skills(sections: dict[str, list[str]]) -> list[dict[str, Any]]:
    lines = sections.get("technical skills", sections.get("skills", []))
    result: list[dict[str, Any]] = []
    for line in lines:
        match = re.match(r"^([^:]{2,50}):\s*(.+)$", line)
        if not match:
            continue
        category, values = match.groups()
        items = split_commas(values)
        if items:
            result.append({"category": category.strip(), "items": items})
    if not result:
        raise ValueError("Could not find any categorized skills in the resume.")
    return result


def slugify(value: str) -> str:
    return re.sub(r"-+", "-", re.sub(r"[^a-z0-9]+", "-", value.lower())).strip("-")


def normalized_name(value: str) -> str:
    return re.sub(r"[^a-z0-9]", "", value.lower())


def parse_projects(sections: dict[str, list[str]]) -> list[dict[str, Any]]:
    lines = sections.get("projects", [])
    projects: list[dict[str, Any]] = []
    current: dict[str, Any] | None = None
    for line in lines:
        heading = (
            re.match(r"^(.+?)\s+[–—-]\s+(.+?)\|(.+)$", line)
            if not line.startswith(("–", "—", "-"))
            else None
        )
        if heading:
            if current:
                projects.append(current)
            title, description, stack = heading.groups()
            current = {
                "title": title.strip(),
                "slug": slugify(title),
                "description": description.strip(),
                "stack": split_commas(stack),
                "highlights": [],
            }
        elif current and line.startswith(("–", "—", "-")):
            current["highlights"].append(line.lstrip("–—- ").strip())
        elif current and current["highlights"] and line not in {"GitHub", "GitHub | Live Demo"}:
            current["highlights"][-1] = clean_line(
                f"{current['highlights'][-1]} {line}"
            )
    if current:
        projects.append(current)
    if not projects:
        raise ValueError("Could not find any project headings in the resume.")
    return projects


def parse_experience(sections: dict[str, list[str]]) -> list[dict[str, str]]:
    lines = (
        sections.get("experience")
        or sections.get("leadership / extracurricular")
        or sections.get("leadership & extracurricular")
        or []
    )
    entries: list[dict[str, str]] = []
    current: dict[str, str] | None = None

    def finish() -> None:
        if current and current.get("role") and current.get("organization"):
            entries.append(current.copy())

    for line in lines:
        if line.startswith(("–", "—", "-")):
            if current and current.get("role"):
                current["description"] = clean_line(
                    f"{current.get('description', '')} {line.lstrip('–—- ')}"
                )
            continue
        if current is None:
            current = {"organization": line, "role": "", "description": ""}
        elif not current["role"]:
            current["role"] = re.sub(r"\s+IIIT Nagpur$", "", line).strip()
        else:
            finish()
            current = {"organization": line, "role": "", "description": ""}
    finish()

    for entry in entries:
        entry["type"] = (
            "leadership"
            if re.search(r"lead|manager|president|secretary|orator", entry["role"] + entry["organization"], re.I)
            else "technical"
        )
    return entries


def parse_certifications(sections: dict[str, list[str]]) -> list[str]:
    lines = next(
        (
            sections[header]
            for header in (
                "certifications",
                "certification",
                "certificates",
                "certifications & awards",
                "certificates & awards",
            )
            if header in sections
        ),
        [],
    )
    return [line.lstrip("–—- ").strip() for line in lines if line.strip()]


def readme_summary(repo: dict[str, Any]) -> str | None:
    owner = repo["owner"]["login"]
    repo_name = repo["name"]
    branch = repo.get("default_branch", "main")
    url = f"https://raw.githubusercontent.com/{owner}/{repo_name}/{branch}/README.md"
    try:
        content = fetch(url).decode("utf-8", errors="replace")
    except urllib.error.HTTPError as error:
        if error.code == 404:
            return None
        raise

    content = re.sub(r"!\[[^\]]*\]\([^)]+\)", "", content)
    content = re.sub(r"\[\]\([^)]+\)", "", content)
    content = re.sub(r"<img\b[^>]*>", "", content, flags=re.IGNORECASE)
    content = re.sub(r"<[^>]+>", " ", content)
    paragraphs: list[str] = []
    for raw_line in content.splitlines():
        line = raw_line.strip()
        if not line or line.startswith("#") or not re.sub(r"\W", "", line):
            if paragraphs:
                break
            continue
        paragraphs.append(line)
    summary = clean_line(" ".join(paragraphs))
    summary = re.sub(r"\[([^\]]+)\]\([^)]+\)", r"\1", summary)
    summary = re.sub(r"`([^`]+)`", r"\1", summary)
    summary = re.sub(r"[*_~]", "", summary)
    return summary[:500] or None


def fetch_repositories() -> list[dict[str, Any]]:
    url = (
        f"https://api.github.com/users/{GITHUB_USERNAME}/repos"
        "?per_page=100&sort=updated"
    )
    return json.loads(fetch(url, "application/vnd.github+json"))


def match_repository(
    project: dict[str, Any], repositories: list[dict[str, Any]]
) -> dict[str, Any] | None:
    title = normalized_name(project["title"])
    exact_matches = [
        repo
        for repo in repositories
        if normalized_name(repo["name"]) == title
    ]
    if exact_matches:
        return exact_matches[0]
    matches = [
        repo
        for repo in repositories
        if normalized_name(repo["name"]).startswith(title)
    ]
    return matches[0] if matches else None


def enrich_projects(
    projects: list[dict[str, Any]], repositories: list[dict[str, Any]]
) -> list[dict[str, Any]]:
    enriched: list[dict[str, Any]] = []
    for project in projects:
        repo = match_repository(project, repositories)
        if not repo:
            project["repository"] = None
            enriched.append(project)
            continue
        project["repository"] = {
            "name": repo["name"],
            "url": repo["html_url"],
            "description": repo.get("description"),
            "language": repo.get("language"),
            "topics": repo.get("topics", []),
            "stars": repo.get("stargazers_count", 0),
            "readmeSummary": readme_summary(repo),
        }
        enriched.append(project)
    return enriched


def main() -> None:
    local_pdf = Path(sys.argv[1]) if len(sys.argv) > 1 else None
    text, resume_hash = extract_resume(local_pdf)
    sections = sections_from(text)
    projects = enrich_projects(parse_projects(sections), fetch_repositories())
    data = {
        "resumeSha256": resume_hash,
        "skills": parse_skills(sections),
        "experience": parse_experience(sections),
        "projects": projects,
        "certifications": parse_certifications(sections),
    }
    OUTPUT.write_text(
        json.dumps(data, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )
    print(f"Updated {OUTPUT.relative_to(ROOT)}")
    print(
        f"Skills: {sum(len(group['items']) for group in data['skills'])}, "
        f"experience: {len(data['experience'])}, projects: {len(projects)}, "
        f"certifications: {len(data['certifications'])}"
    )


if __name__ == "__main__":
    main()
