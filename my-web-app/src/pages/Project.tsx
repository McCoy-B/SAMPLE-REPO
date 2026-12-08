
import ProjectCard from "../components/ProjectCard";

function Projects() {
    return (
        <main>
            <h1>Projects</h1>

            <ProjectCard
                title="Personal Expense Tracker"
                description="Helps students record daily expenses and monitor their remaining budget."
                tech="React, Tailwind CSS"
            />

            <ProjectCard
                title="Online Notes Organizer"
                description="Allows students to create, save, edit, and organize their class notes."
                tech="React, Tailwind CSS"
            />

            <ProjectCard
                title="Student Information System"
                description="Stores and displays student information such as name, student ID, course, and year level."
                tech="React, Tailwind CSS"
            />
        </main>
    );
}

export default Projects;

