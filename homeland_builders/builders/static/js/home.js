document.addEventListener("DOMContentLoaded", async () => {
  const API_BASE_URL = "https://homelandbuildersfe.onrender.com";

  const grid = document.getElementById("selectedProjectsGrid");

  const message = document.getElementById("selectedProjectsMessage");

  if (!grid || !message) return;

  // =========================================
  // EXISTING CARD TEMPLATES
  // =========================================

  const normalTemplate = grid
    .querySelector(".portfolio-card-first")
    ?.cloneNode(true);

  const wideTemplate = grid
    .querySelector(".portfolio-card-wide")
    ?.cloneNode(true);

  grid.replaceChildren();
  grid.style.display = "none";

  // =========================================
  // SELECTED PROJECTS API
  // =========================================

  async function getSelectedProjects() {
    const endpoint = `${API_BASE_URL}/api/selected-projects/`;

    console.log("Selected Projects API:", endpoint);

    const response = await fetch(endpoint, {
      method: "GET",
      headers: {
        Accept: "application/json",
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }

    const result = await response.json();

    console.log("Selected Projects API Response:", result);

    if (result.status === false || !Array.isArray(result.data)) {
      throw new Error(result.message || "Unable to load selected projects.");
    }

    return result.data;
  }

  // =========================================
  // CREATE PROJECT CARD
  // =========================================

  function createProjectCard(project, index) {
    const position = index % 3;
    const isWide = position === 2;

    const template = isWide ? wideTemplate : normalTemplate;

    const card = template.cloneNode(true);

    card.classList.remove(
      "portfolio-card-first",
      "portfolio-card-second",
      "portfolio-card-wide",
    );

    if (position === 0) {
      card.classList.add("portfolio-card-first");
    } else if (position === 1) {
      card.classList.add("portfolio-card-second");
    } else {
      card.classList.add("portfolio-card-wide");
    }

    // Project Details URL

    card.href = `/projects/${encodeURIComponent(project.id)}/`;

    // Project Image

    const image = card.querySelector(".portfolio-card-image");

    if (image) {
      if (project.main_image) {
        image.src = project.main_image;
        image.alt = project.title || "Project";
        image.loading = "lazy";
      } else {
        image.remove();
      }
    }

    // Project Subcategory

    const category = card.querySelector(".portfolio-category");

    if (category) {
      category.textContent = project.subcategory_name || "";
    }

    // Project Location

    const location = card.querySelector(".portfolio-location");

    if (location) {
      location.textContent = project.city || "";
    }

    // Project Title

    const title = card.querySelector(".portfolio-card-title");

    if (title) {
      title.textContent = project.title || "Untitled Project";
    }

    return card;
  }

  // =========================================
  // RENDER SELECTED PROJECTS
  // =========================================

  function renderSelectedProjects(projects) {
    grid.replaceChildren();

    const validProjects = projects.filter((project) => project?.id);

    if (!validProjects.length) {
      message.textContent = "No selected projects available.";

      message.hidden = false;

      return;
    }

    validProjects.forEach((project, index) => {
      const card = createProjectCard(project, index);

      grid.appendChild(card);
    });

    grid.hidden = false;
    grid.style.removeProperty("display");

    message.hidden = true;

    console.log("Selected Projects loaded successfully");

    console.log("Total Selected Projects:", validProjects.length);
  }

  // =========================================
  // INITIALIZE
  // =========================================

  try {
    if (!normalTemplate || !wideTemplate) {
      throw new Error("Project card templates not found.");
    }

    const projects = await getSelectedProjects();

    renderSelectedProjects(projects);
  } catch (error) {
    grid.hidden = true;
    grid.style.display = "none";

    message.hidden = false;

    message.textContent = error.message || "Something went wrong.";

    console.error("Selected Projects Error:", error);
  }
});
// =============================================
// HOME ENQUIRY - PROJECT TYPES API
// =============================================

document.addEventListener("DOMContentLoaded", async () => {
  const API_BASE_URL = "https://homelandbuildersfe.onrender.com";

  const container = document.getElementById("journeyProjectOptions");

  const message = document.getElementById("journeyProjectMessage");

  const form = document.getElementById("journey-form");

  if (!container || !message || !form) return;

  const submitButton = form.querySelector('button[type="submit"]');

  if (submitButton) {
    submitButton.disabled = true;
  }

  // =========================================
  // GET PROJECT TYPES
  // =========================================

  async function getProjectTypes() {
    const endpoint = `${API_BASE_URL}/api/contact/project-types/`;

    console.log("Project Types API:", endpoint);

    const response = await fetch(endpoint, {
      method: "GET",
      headers: {
        Accept: "application/json",
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }

    const result = await response.json();

    console.log("Project Types API Response:", result);

    if (result.status === false || !Array.isArray(result.data)) {
      throw new Error(result.message || "Unable to load project types.");
    }

    return result.data;
  }

  // =========================================
  // RENDER PROJECT TYPES
  // =========================================

  function renderProjectTypes(projectTypes) {
    container.replaceChildren();

    const validTypes = projectTypes.filter(
      (type) => type?.id != null && type?.name,
    );

    if (!validTypes.length) {
      message.textContent = "No project types available.";

      message.hidden = false;

      return;
    }

    validTypes.forEach((projectType, index) => {
      const label = document.createElement("label");

      label.className = "journey-type-option";

      const input = document.createElement("input");

      input.type = "radio";

      input.name = "project_type";

      input.value = projectType.id;

      input.required = true;

      input.checked = index === 0;
      input.defaultChecked = index === 0;

      const text = document.createElement("span");

      text.textContent = projectType.name;

      label.append(input, text);

      container.appendChild(label);
    });

    message.hidden = true;

    if (submitButton) {
      submitButton.disabled = false;
    }

    console.log("Project Types loaded successfully");

    console.log("Total Project Types:", validTypes.length);
  }

  // =========================================
  // INITIALIZE
  // =========================================

  try {
    const projectTypes = await getProjectTypes();

    renderProjectTypes(projectTypes);
  } catch (error) {
    message.hidden = false;

    message.textContent = error.message || "Unable to load project types.";

    console.error("Project Types Error:", error);
  }
});
// =============================================
// HOME ENQUIRY - FORM SUBMISSION API
// =============================================

document.addEventListener("DOMContentLoaded", () => {
  const API_BASE_URL = "https://homelandbuildersfe.onrender.com";

  const form = document.getElementById("journey-form");
  const message = document.getElementById("journeyFormMessage");

  if (!form || !message) return;

  const submitButton = form.querySelector('button[type="submit"]');
  const buttonText = submitButton?.querySelector("span");

  if (!submitButton || !buttonText) return;

  const originalText = buttonText.textContent;

  // =========================================
  // FORM MESSAGE
  // =========================================

  function showMessage(text, type) {
    message.textContent = text;
    message.className = `journey-form-message ${type}`;
    message.hidden = false;
  }

  // =========================================
  // SUBMIT ENQUIRY
  // =========================================

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (submitButton.disabled) return;

    message.hidden = true;

    const formData = new FormData(form);

    const fullName = String(formData.get("full_name") || "").trim();

    const email = String(formData.get("email") || "").trim();

    const projectType = Number(formData.get("project_type"));

    // VALIDATION

    if (
      !fullName ||
      !email ||
      !Number.isInteger(projectType) ||
      projectType <= 0
    ) {
      showMessage("Please complete all required fields.", "error");

      return;
    }

    const payload = {
      full_name: fullName,
      email: email,
      project_type: projectType,
    };

    // LOADING STATE

    submitButton.disabled = true;
    buttonText.textContent = "Submitting...";

    try {
      const response = await fetch(`${API_BASE_URL}/api/enquiry/create/`, {
        method: "POST",

        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },

        body: JSON.stringify(payload),
      });

      const result = await response.json().catch(() => null);

      if (!response.ok || result?.status !== true) {
        throw new Error(result?.message || "Unable to submit enquiry.");
      }

      // SUCCESS MESSAGE

      showMessage(
        result.message || "Enquiry submitted successfully.",
        "success",
      );

      // =====================================
      // WHATSAPP MESSAGE
      // =====================================

      const projectTypeName =
        form
          .querySelector('input[name="project_type"]:checked')
          ?.closest("label")
          ?.textContent.trim() || payload.project_type;

      const submittedAt = new Date();

      const submittedDate = submittedAt.toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "long",
        year: "numeric",
        timeZone: "Asia/Kolkata",
      });

      const submittedTime = submittedAt.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
        timeZone: "Asia/Kolkata",
      });

      const whatsappMessage = `*HOMELAND BUILDERS*

*New Website Enquiry*

A new project enquiry has been received through our website.

━━━━━━━━━━━━━━━━━

*Customer Details*

*Name:* ${payload.full_name}
*Email:* ${payload.email}
*Project Type:* ${projectTypeName}

━━━━━━━━━━━━━━━━━

*Submission Details*

*Date:* ${submittedDate}
*Time:* ${submittedTime}
*Source:* Website – Home Page

━━━━━━━━━━━━━━━━━

_Homeland Builders | Website Enquiries_`;
      // RESET FORM

      form.reset();

      console.log("Enquiry submitted successfully");

      // WHATSAPP SHARE OPTION
      // DIRECT WHATSAPP REDIRECT

      if (typeof window.sendWhatsAppMessage === "function") {
        window.sendWhatsAppMessage(whatsappMessage);
      }
    } catch (error) {
      showMessage(
        error.message || "Something went wrong. Please try again.",
        "error",
      );

      console.error("Enquiry Submission Error:", error);
    } finally {
      submitButton.disabled = false;
      buttonText.textContent = originalText;
    }
  });
});

// =============================================
// PROJECT CATEGORY STATISTICS API
// =============================================

document.addEventListener("DOMContentLoaded", async () => {
  const API_BASE_URL = "https://homelandbuildersfe.onrender.com";

  const cards = document.querySelectorAll(".home-showcase-card[data-category]");

  if (!cards.length) return;

  try {
    const endpoint = `${API_BASE_URL}/api/project-category-statistics/`;

    console.log("Project Statistics API:", endpoint);

    const response = await fetch(endpoint, {
      method: "GET",

      headers: {
        Accept: "application/json",
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }

    const result = await response.json();

    console.log("Project Statistics Response:", result);

    if (!Array.isArray(result.category_statistics)) {
      throw new Error("Invalid category statistics response.");
    }

    // =====================================
    // UPDATE CATEGORY CARDS
    // =====================================

    cards.forEach((card, index) => {
      const categoryName = card.dataset.category;
      card.href = `/projects/?${new URLSearchParams({
        selected_category: categoryName,
      }).toString()}`;

      const category = result.category_statistics.find(
        (item) => item.category_name === categoryName,
      );

      const label = card.querySelector(".showcase-card-label");

      const description = card.querySelector(".showcase-card-description");
      const image = card.querySelector(".showcase-card-image");

      if (!category) {
        if (description) {
          description.textContent = "Statistics unavailable";
        }

        return;
      }

      // =====================================
      // UPDATE CATEGORY IMAGE
      // =====================================

      if (image) {
        image.alt = category.category_name || "Project category";

        image.onload = () => {
          image.hidden = false;
        };

        image.onerror = () => {
          image.hidden = true;

          console.warn("Category image unavailable:", category.category_name);
        };

        if (
          typeof category.category_image === "string" &&
          category.category_image.trim()
        ) {
          image.src = category.category_image.trim();
        } else {
          image.removeAttribute("src");
          image.hidden = true;
        }
      }

      // UPDATE SUBCATEGORY LABEL

      if (label && category.most_used_subcategory) {
        const number = String(index + 1).padStart(2, "0");

        label.textContent = `${number} ${category.most_used_subcategory}`;
      }

      // UPDATE PROJECT COUNT

      if (description) {
        switch (categoryName) {
          case "Urban Sanctuaries":
            description.textContent = `${category.completed_projects} Completed`;

            break;

          case "Bespoke Estates":
            description.textContent = `${category.total_projects} ${
              category.total_projects === 1 ? "Bespoke Home" : "Bespoke Homes"
            }`;

            break;

          case "Active Developments":
            description.textContent = `${category.ongoing_projects} In Progress`;

            break;

          default:
            description.textContent = `${category.total_projects} Projects`;
        }
      }
    });

    console.log("Project Category Statistics loaded successfully");

    console.log("Overall Statistics:", result.overall_statistics);
  } catch (error) {
    console.error("Project Statistics Error:", error);

    cards.forEach((card) => {
      const description = card.querySelector(".showcase-card-description");

      if (description) {
        description.textContent = "Statistics unavailable";
      }
    });
  }
});
