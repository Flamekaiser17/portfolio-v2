import unittest

from scripts.sync_portfolio import (
    match_repository,
    parse_certifications,
    parse_experience,
    parse_projects,
    parse_skills,
    sections_from,
)


RESUME_TEXT = """\
Technical Skills
    Languages: JavaScript, Python, C++
    Databases: PostgreSQL (Prisma, Supabase), Redis
Projects
    Alpha – Dispatch Engine | Node.js, PostgreSQL (Prisma), Redis
    GitHub
    – Built a reliable dispatch service with atomic locks.
     Added background workers for queued tasks.
    Beta — Video Platform | Node.js, MongoDB
    – Added searchable video transcripts.
Leadership / Extracurricular
    Example Technical Club
    Junior Developer
    – Built internal automation tools.
    Example Speaking Club
    Event Lead
    – Organized workshops for students.
Certifications
    Cloud Practitioner Certificate
"""


class PortfolioSyncTests(unittest.TestCase):
    def setUp(self) -> None:
        self.sections = sections_from(RESUME_TEXT)

    def test_extracts_skills_without_splitting_parenthesized_commas(self) -> None:
        skills = parse_skills(self.sections)
        self.assertEqual(skills[1]["items"], ["PostgreSQL (Prisma, Supabase)", "Redis"])

    def test_extracts_projects_and_wrapped_resume_highlights(self) -> None:
        projects = parse_projects(self.sections)
        self.assertEqual([project["title"] for project in projects], ["Alpha", "Beta"])
        self.assertEqual(
            projects[0]["highlights"],
            [
                "Built a reliable dispatch service with atomic locks. Added background workers for queued tasks."
            ],
        )

    def test_extracts_experience_and_certifications(self) -> None:
        experience = parse_experience(self.sections)
        self.assertEqual(len(experience), 2)
        self.assertEqual(experience[0]["role"], "Junior Developer")
        self.assertIn("automation tools", experience[0]["description"])
        self.assertEqual(
            parse_certifications(self.sections),
            ["Cloud Practitioner Certificate"],
        )

    def test_prefers_exact_repository_name_over_prefix_match(self) -> None:
        projects = parse_projects(self.sections)
        repositories = [
            {"name": "Alpha-archive"},
            {"name": "Alpha"},
        ]
        self.assertEqual(
            match_repository(projects[0], repositories)["name"],
            "Alpha",
        )


if __name__ == "__main__":
    unittest.main()
