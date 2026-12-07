document.addEventListener("DOMContentLoaded", async () => {

    const page = document.getElementById("projectDetails");

    if (!page) return;

    const slug = page.dataset.projectSlug;
    const staticRoot = page.dataset.staticRoot;

    const hero = document.getElementById("pdHero");
    const message = document.getElementById("pdMessage");


    // =========================================
    // API CONFIGURATION
    // =========================================

    const USE_MOCK_DATA = true;

    const API_BASE_URL = "/api/projects/";


    // =========================================
    // TEMPORARY PROJECT DATA
    // =========================================

    const mockProjects = {

        "homeland-serenity": {

            slug: "homeland-serenity",

            title: "Homeland Serenity",

            category: "Premium Villas",

            location: "Coimbatore",

            description:
                "A monolithic sanctuary of post-tensioned concrete, seasoned Burmese teak, and passive tropical cooling, engineered for quiet permanence.",

            hero_image:
                staticRoot + "homeland-serenity-details.webp",

            plot_area: "18,500 sq.ft",

            built_up_area: "12,400 sq.ft",

            structural_system: "Post-Tensioned Concrete",

            status: "Completed 2025"

        }

    };


    // =========================================
    // GET PROJECT DETAILS
    // =========================================

    async function getProjectDetails(projectSlug) {

        if (USE_MOCK_DATA) {

            const project = mockProjects[projectSlug];

            if (!project) {
                throw new Error("Project details not found.");
            }

            return project;
        }

        const response = await fetch(
            `${API_BASE_URL}${encodeURIComponent(projectSlug)}/`,
            {
                headers: {
                    "Accept": "application/json"
                }
            }
        );

        if (response.status === 404) {
            throw new Error("Project details not found.");
        }

        if (!response.ok) {
            throw new Error("Unable to load project details.");
        }

        return await response.json();
    }


    // =========================================
    // RENDER PROJECT DATA
    // =========================================

    function renderProject(project) {

        const setText = (id, value) => {

            const element = document.getElementById(id);

            if (element) {
                element.textContent = value || "—";
            }

        };

        setText("pdCategory", project.category);
        setText("pdLocation", project.location);
        setText("pdTitle", project.title);
        setText("pdDescription", project.description);

        setText("pdPlotArea", project.plot_area);
        setText("pdBuiltArea", project.built_up_area);
        setText("pdStructure", project.structural_system);
        setText("pdStatus", project.status);

        const heroImage = document.getElementById("pdHeroImage");

        if (project.hero_image) {
            heroImage.src = project.hero_image;
            heroImage.alt = project.title || "Project architecture";
        }

        document.title =
            `${project.title} | Homeland Builders`;

        hero.hidden = false;
        message.hidden = true;

    }


    // =========================================
    // INITIALIZE PAGE
    // =========================================

    try {

        const project = await getProjectDetails(slug);

        renderProject(project);

    } catch (error) {

        hero.hidden = true;
        message.hidden = false;

        message.textContent =
            error.message || "Something went wrong.";

        console.error("Project details error:", error);

    }

});