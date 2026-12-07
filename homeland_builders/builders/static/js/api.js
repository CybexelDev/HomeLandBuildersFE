const API_BASE_URL = "https://homelandbuildersfe.onrender.com";


// ==========================================
// REUSABLE API REQUEST
// ==========================================

async function apiRequest(endpoint) {

    try {

        const response = await fetch(
            `${API_BASE_URL}${endpoint}`,
            {
                method: "GET",
                headers: {
                    "Accept": "application/json"
                }
            }
        );

        if (!response.ok) {
            throw new Error(
                `HTTP Error: ${response.status}`
            );
        }

        const result = await response.json();

        return result;

    } catch (error) {

        console.error("API Request Failed:", error);

        throw error;

    }
}


// ==========================================
// GET ALL PROJECTS
// ==========================================
// ==========================================
// GET ALL PROJECTS / FILTERED PROJECTS
// ==========================================

async function getProjects(category = "") {

    let endpoint = "/api/projects/";

    if (category && category !== "all") {

        const params = new URLSearchParams({
            selected_category: category
        });

        endpoint += `?${params.toString()}`;

    }

    console.log("Projects API:", `${API_BASE_URL}${endpoint}`);

    const result = await apiRequest(endpoint);

    if (
        result.status !== true ||
        !Array.isArray(result.data)
    ) {

        throw new Error("Invalid projects response");

    }

    return result.data;

}

// ==========================================
// TEST PROJECTS API
// ==========================================

async function testAPIConnection() {

    try {

        const projects = await getProjects();

        console.log("API Connected Successfully");

        console.log("Total Projects:", projects.length);

        console.log("Projects:", projects);

    } catch (error) {

    if (requestId !== latestProjectsRequest) return;

    console.error("Unable to load projects:", error);

    grid.textContent =
        "Unable to load projects. Please try again.";

    count.textContent = "00 PROJECTS";

} finally {

    if (requestId === latestProjectsRequest) {

        grid.removeAttribute("aria-busy");

    }

}
}

// ==========================================
// RENDER DYNAMIC PROJECT CARDS
// ==========================================

let latestProjectsRequest = 0;

async function loadCuratedProjects(category = "") {

    const requestId = ++latestProjectsRequest;

    const grid = document.getElementById(
        "curatedProjectsGrid"
    );

    const count = document.getElementById(
        "curatedProjectCount"
    );

    if (!grid || !count) return;

    try {

        grid.innerHTML =
    '<p class="projects-loading">Loading projects...</p>';

grid.setAttribute("aria-busy", "true");

count.textContent = "— PROJECTS";

const projects = await getProjects(category);

if (requestId !== latestProjectsRequest) return;

        grid.replaceChildren();

        count.textContent =
            `${String(projects.length).padStart(2, "0")} PROJECTS`;

        if (projects.length === 0) {

            grid.textContent = "No projects available.";

            return;
        }

        projects.forEach((project, index) => {

            const card = document.createElement("article");

            card.className = "curated-project-card";

            card.dataset.category = project.category || "";

            card.dataset.projectId = project.id;

            card.innerHTML = `

                <img class="curated-project-image"
                     loading="lazy">

                <div class="curated-project-gradient"></div>

                <div class="curated-project-badges">

                    <span class="curated-location-badge"></span>

                    <span class="curated-status-badge"></span>

                </div>

                <div class="curated-project-details">

                    <div class="curated-project-text">

                        <span class="curated-project-label"></span>

                        <h3 class="curated-project-title"></h3>

                    </div>

                    <button type="button"
                            class="curated-project-arrow">

                        <svg width="20"
                             height="20"
                             viewBox="0 0 24 24"
                             fill="none"
                             aria-hidden="true">

                            <path
                                d="M8 3.5 Q8 2 9.5 2.8
                                   L21.5 10.5
                                   Q24 12 21.5 13.5
                                   L9.5 21.2
                                   Q8 22 8 20.5
                                   V16.5
                                   A4.5 4.5 0 0 0 8 7.5
                                   Z"
                                fill="currentColor"
                            />

                            <circle cx="8" cy="12"
                                    r="3"
                                    fill="currentColor"/>

                            <circle cx="2.5" cy="12"
                                    r="1.5"
                                    fill="currentColor"/>

                        </svg>

                    </button>

                </div>
            `;

            const image = card.querySelector(
                ".curated-project-image"
            );

            image.src = project.main_image || "";
            image.alt = project.title || "Project image";

            card.querySelector(
                ".curated-location-badge"
            ).textContent =
                `${project.city || ""} · ${project.category || ""}`
                .toUpperCase();

            const statusBadge = card.querySelector(
                ".curated-status-badge"
            );

            const status = String(
                project.status || ""
            ).toLowerCase();

            if (status === "inprogress") {

                statusBadge.classList.add(
                    "curated-status-progress"
                );

                const dot = document.createElement("span");

                dot.className = "curated-status-dot";

                statusBadge.append(
                    dot,
                    " IN PROGRESS"
                );

            } else {

                statusBadge.textContent =
                    status.toUpperCase() || "PROJECT";

            }

            card.querySelector(
                ".curated-project-label"
            ).textContent =
                `${String(index + 1).padStart(2, "0")} / ${
                    project.subcategory_name || ""
                }`.toUpperCase();

            card.querySelector(
                ".curated-project-title"
            ).textContent = project.title || "";

            const arrow = card.querySelector(
                ".curated-project-arrow"
            );

            arrow.setAttribute(
                "aria-label",
                `View ${project.title || "project"}`
            );

            arrow.addEventListener("click", () => {

    if (!project.id) return;

    window.location.href =
        `/projects/${encodeURIComponent(project.id)}/`;

});
            grid.appendChild(card);

        });

        console.log("Project cards loaded successfully");

    } catch (error) {

        console.error("Unable to load projects:", error);

        grid.textContent =
            "Unable to load projects. Please try again.";

        count.textContent = "00 PROJECTS";

    }
}


// ==========================================
// GET FEATURED PROJECTS
// ==========================================

async function getFeaturedProjects() {

    const result = await apiRequest(
        "/api/featured-projects/"
    );

    if (
        result.status !== true ||
        !Array.isArray(result.data)
    ) {
        throw new Error("Invalid featured projects response");
    }

    return result.data;
}


// ==========================================
// RENDER FEATURED COMMISSION
// ==========================================

async function loadFeaturedProject() {

    const section = document.getElementById(
        "featuredCommissionSection"
    );

    if (!section) return;

    try {

        const projects = await getFeaturedProjects();

        console.log("Featured Projects:", projects);

        if (projects.length === 0) {

            section.hidden = true;

            return;
        }

        // Display the first featured project
        const project = projects[0];

        section.dataset.projectId = project.id || "";

        // ==================================
        // PROJECT IMAGE
        // ==================================

        const image = section.querySelector(
            ".featured-project-image"
        );

        if (project.main_image) {

            image.src = project.main_image;

        } else {

            image.removeAttribute("src");

        }

        image.alt = project.title || "Featured project";


        // ==================================
        // LOCATION AND CATEGORY
        // ==================================

        const category = section.querySelector(
            ".featured-project-category"
        );

        category.children[0].textContent =
            (project.city || "").toUpperCase();

        category.children[2].textContent =
            (project.subcategory_name || "").toUpperCase();


        // ==================================
        // PROJECT TITLE
        // ==================================

        const title = section.querySelector(
            ".featured-project-title"
        );

        const titleWords = String(
            project.title || ""
        ).toUpperCase().trim().split(/\s+/);

        title.replaceChildren();

        if (titleWords.length > 1) {

            title.append(
                titleWords[0],
                document.createElement("br"),
                titleWords.slice(1).join(" ")
            );

        } else {

            title.textContent = titleWords[0];

        }


        // ==================================
        // PROJECT DESCRIPTION
        // ==================================

        section.querySelector(
            ".featured-project-description"
        ).textContent = project.description || "";


        // ==================================
        // BUILT-UP AREA
        // ==================================

        const specValues = section.querySelectorAll(
            ".featured-spec-value"
        );

        const areaUnit = document.createElement("span");

        areaUnit.className = "featured-area-unit";

        areaUnit.textContent = "sq.ft";

        const area = project.build_area;

        const formattedArea =
            area !== null &&
            area !== undefined &&
            area !== "" &&
            Number.isFinite(Number(area))
                ? Number(area).toLocaleString("en-IN")
                : area || "—";

        specValues[0].replaceChildren(
            String(formattedArea),
            " "
        );

        if (
            area !== null &&
            area !== undefined &&
            area !== "" &&
            Number.isFinite(Number(area))
        ) {
            specValues[0].append(areaUnit);
        }


        // ==================================
        // PROJECT STATUS
        // ==================================

        const status = String(
            project.status || ""
        ).toLowerCase();

        let statusText = "—";

        if (status === "completed") {

            statusText = "Completed";

        } else if (status === "inprogress") {

            statusText = "In Progress";

        } else if (status) {

            statusText =
                status.charAt(0).toUpperCase() +
                status.slice(1);

        }

        specValues[1].textContent = statusText;


        // ==================================
        // COMPLETION YEAR
        // ==================================

        if (project.year_of_completion) {

            const year = document.createElement("span");

            year.className = "featured-status-year";

            year.textContent = project.year_of_completion;

            specValues[1].append(" ", year);

        }


        // ==================================
        // VIEW PROJECT BUTTON
        // ==================================

        const viewButton = section.querySelector(
            ".featured-view-btn"
        );

        if (project.id) {

            viewButton.href =
                `/projects/${encodeURIComponent(project.id)}/`;

            viewButton.removeAttribute("aria-disabled");

        }

        viewButton.setAttribute(
            "aria-label",
            `View ${project.title || "project"}`
        );


        // ==================================
        // PROJECT REFERENCE
        // ==================================

        const reference = section.querySelector(
            ".featured-project-reference"
        );

        // Hide the static HS-01 reference until
        // a reference field is available from the API.
        if (reference) {

            reference.hidden = true;

        }

        section.hidden = false;

        console.log(
            "Featured Commission loaded successfully"
        );

        console.log(
            "Featured Project ID:", project.id
        );

    } catch (error) {

        console.error(
            "Unable to load featured project:", error
        );

        section.hidden = true;

    }
}


// ==========================================
// INITIALIZE FEATURED COMMISSION
// ==========================================

if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        loadFeaturedProject
    );

} else {

    loadFeaturedProject();

}

// ==========================================
// GET PROJECT CATEGORIES
// ==========================================

async function getProjectCategories() {

    const endpoint = "/api/project-categories/";

    console.log(
        "Project Categories API:",
        `${API_BASE_URL}${endpoint}`
    );

    const result = await apiRequest(endpoint);

    if (
        result.status !== true ||
        !Array.isArray(result.data)
    ) {

        throw new Error("Invalid project categories response");

    }

    return result.data;

}


// ==========================================
// DYNAMIC CATEGORY FILTERS
// ==========================================

async function initializeProjectFilters() {

    const container = document.getElementById(
        "projectCategoryFilters"
    );

    const message = document.getElementById(
        "projectCategoryMessage"
    );

    const grid = document.getElementById(
        "curatedProjectsGrid"
    );

    if (!container || !grid) return;

    const allButton = container.querySelector(
        '[data-filter="all"]'
    );

    if (!allButton) return;


    // ======================================
    // CATEGORY CLICK EVENT
    // ======================================

    container.addEventListener("click", event => {

        const button = event.target.closest(
            ".projects-filter-btn"
        );

        if (!button || !container.contains(button)) return;

        container.querySelectorAll(
            ".projects-filter-btn"
        ).forEach(item => {

            item.classList.remove("active");

            item.setAttribute("aria-pressed", "false");

        });

        button.classList.add("active");

        button.setAttribute("aria-pressed", "true");

        const category = button.dataset.filter;

        console.log("Selected Category:", category);

        loadCuratedProjects(
            category === "all" ? "" : category
        );

    });


    // ======================================
    // LOAD CATEGORY BUTTONS
    // ======================================

    try {

        const categories = await getProjectCategories();

        container.replaceChildren(allButton);

        categories.forEach(category => {

            if (!category.name) return;

            const button = document.createElement("button");

            button.type = "button";

            button.className = "projects-filter-btn";

            button.dataset.filter = category.name;

            button.textContent = category.name;

            button.setAttribute("aria-pressed", "false");

            container.appendChild(button);

        });

        if (message) {

            message.hidden = true;

        }

        console.log(
            "Project Categories loaded successfully"
        );

        console.log(
            "Total Categories:",
            categories.length
        );

    } catch (error) {

        console.error(
            "Unable to load project categories:",
            error
        );

        if (message) {

            message.textContent =
                "Unable to load project categories.";

            message.hidden = false;

        }

    }


    // ======================================
    // INITIAL PROJECT LOAD
    // ======================================

    const requestedCategory = new URLSearchParams(
        window.location.search
    ).get("selected_category");

    const selectedButton = Array.from(
        container.querySelectorAll(".projects-filter-btn")
    ).find(button => {

        return button.dataset.filter === requestedCategory;

    });

    if (selectedButton) {

        selectedButton.click();

    } else {

        allButton.click();

    }

}


// ==========================================
// INITIALIZE PROJECTS PAGE
// ==========================================

if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        initializeProjectFilters
    );

} else {

    initializeProjectFilters();

}

// ==========================================
// INITIALIZE CATEGORY FILTERS
// ==========================================

if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        initializeProjectFilters
    );

} else {

    initializeProjectFilters();

}