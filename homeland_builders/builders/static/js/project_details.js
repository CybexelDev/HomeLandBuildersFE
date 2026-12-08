document.addEventListener("DOMContentLoaded", async () => {
  const page = document.getElementById("projectDetails");

  if (!page) return;

  const projectId = page.dataset.projectId;

  console.log("Received Project ID:", projectId);

  const hero = document.getElementById("pdHero");
  const message = document.getElementById("pdMessage");

  // =========================================
  // API CONFIGURATION
  // =========================================

  const API_BASE_URL = "https://homelandbuildersfe.onrender.com";

  // =========================================
  // GET PROJECT DETAILS
  // =========================================

  async function getProjectDetails(projectId) {
    if (!projectId) {
      throw new Error("Project ID is missing.");
    }

    const endpoint = `${API_BASE_URL}/api/projects/${encodeURIComponent(projectId)}/`;

    console.log("Project ID:", projectId);
    console.log("Project Details API:", endpoint);

    const response = await fetch(endpoint, {
      method: "GET",
      headers: {
        Accept: "application/json",
      },
    });

    if (response.status === 404) {
      throw new Error("Project details not found.");
    }

    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }

    const result = await response.json();

    console.log("Project Details API Response:", result);
    console.log(
      "Basic Details:",
      JSON.stringify(result.data?.basic_details, null, 2),
    );
    console.log(
      "Structural Narrative:",
      JSON.stringify(result.data?.structural_narrative, null, 2),
    );

    console.log(
      "Structural Images:",
      JSON.stringify(result.data?.structural_images, null, 2),
    );
    console.log(
      "Materiality & Engineering:",
      JSON.stringify(result.data?.materiality_engineering, null, 2),
    );
    console.log(
      "Spatial Gallery:",
      JSON.stringify(result.data?.gallery, null, 2),
    );
    if (result.status === false) {
      throw new Error(result.message || "Unable to load project details.");
    }

    const project = result.data ?? result;

    if (!project || typeof project !== "object" || Array.isArray(project)) {
      throw new Error("Invalid project details response.");
    }

    return project;
  }

  // =========================================
  // RENDER PROJECT HERO
  // =========================================

  // =========================================
  // RENDER PROJECT HERO DATA
  // =========================================

  function renderProject(projectData) {
    const project = projectData.basic_details;

    if (!project) {
      throw new Error("Basic project details not found.");
    }

    const setText = (id, value) => {
      const element = document.getElementById(id);

      if (element) {
        element.textContent =
          value === null || value === undefined || value === ""
            ? "—"
            : String(value);
      }
    };

    // =====================================
    // HERO CONTENT
    // =====================================

    setText("pdCategory", project.subcategory_name);

    setText("pdLocation", project.city);

    setText("pdTitle", project.title);

    setText("pdDescription", project.description);

    // =====================================
    // PROJECT SPECIFICATIONS
    // =====================================

    setText("pdPlotArea", project.plot_area);

    setText("pdBuiltArea", project.build_up_area);

    setText("pdStructure", project.structural_system);

    // =====================================
    // PROJECT STATUS
    // =====================================

    let status = project.status || "";

    if (status.toLowerCase() === "completed") {
      status = "Completed";
    } else if (status.toLowerCase() === "inprogress") {
      status = "In Progress";
    }

    if (project.year_of_completion) {
      status += ` ${project.year_of_completion}`;
    }

    setText("pdStatus", status);

    // =====================================
    // HERO IMAGE
    // =====================================

    const heroImage = document.getElementById("pdHeroImage");

    if (heroImage && project.main_image) {
      heroImage.src = project.main_image;

      heroImage.alt = project.title || "Project architecture";
    }

    // =====================================
    // PAGE TITLE
    // =====================================

    document.title = `${project.title} | Homeland Builders`;

    // =====================================
    // DISPLAY HERO SECTION
    // =====================================

    hero.hidden = false;

    message.hidden = true;

    console.log("Hero Section loaded successfully");
  }

  // =========================================
  // RENDER ARCHITECTURAL NARRATIVE
  // =========================================

  function renderArchitecturalNarrative(projectData) {
    const content = document.querySelector(".pd-narrative-content");

    if (!content) return;

    const narrative = projectData.structural_narrative?.[0];

    if (!narrative) {
      content.hidden = true;
      return;
    }

    content.hidden = false;

    // NARRATIVE TITLE

    const title = document.getElementById("projectNarrativeTitle");

    if (title) {
      title.textContent = narrative.title || "";
    }

    // NARRATIVE DESCRIPTION

    const description = document.getElementById("projectNarrativeDescription");

    if (description) {
      description.replaceChildren();

      const paragraphs = String(narrative.description || "").split(/\r?\n/);

      paragraphs.forEach((text) => {
        if (!text.trim()) return;

        const paragraph = document.createElement("p");

        paragraph.textContent = text.trim();

        description.appendChild(paragraph);
      });
    }

    // DYNAMIC PROJECT METRICS

    const metrics = content.querySelector(".pd-narrative-metrics");

    if (metrics) {
      metrics.replaceChildren();

      const features = Array.isArray(narrative.features)
        ? narrative.features
        : [];

      features.forEach((feature, index) => {
        const metric = document.createElement("div");

        metric.className = "pd-narrative-metric";

        const value = document.createElement("span");

        value.className = "pd-metric-value";

        if (index === 0) {
          value.classList.add("pd-metric-highlight");
        }

        value.textContent = feature.value ?? "—";

        const label = document.createElement("span");

        label.className = "pd-metric-label";

        label.textContent = feature.name || "";

        metric.append(value, label);

        metrics.appendChild(metric);
      });

      metrics.hidden = features.length === 0;
    }

    console.log("Architectural Narrative loaded successfully");
  }
  // =========================================
  // RENDER STRUCTURAL DIAGRAM
  // =========================================

  function renderStructuralDiagram(projectData) {
    const card = document.querySelector(".pd-structural-card");

    if (!card) return;

    const structural = projectData.structural_images?.[0];

    if (!structural) {
      card.hidden = true;
      return;
    }

    card.hidden = false;

    // STRUCTURAL LABEL

    const label = card.querySelector(".pd-structural-label");

    if (label) {
      label.textContent = structural.title || "";
    }

    // STRUCTURAL TITLE

    const title = document.getElementById("projectStructuralTitle");

    if (title) {
      title.textContent = structural.description || "";
    }

    // STRUCTURAL IMAGE

    const image = document.getElementById("projectStructuralImage");

    if (image) {
      if (structural.image) {
        image.src = structural.image;

        image.alt = structural.description || "Structural diagram";

        image.hidden = false;
      } else {
        image.removeAttribute("src");

        image.hidden = true;
      }
    }

    // STRUCTURAL FOOTER

    const feature = structural.features?.[0];

    const description = document.getElementById("projectStructuralDescription");

    const scale = document.getElementById("projectStructuralScale");

    if (description) {
      description.textContent = feature?.name || "";
    }

    if (scale) {
      scale.textContent = feature?.value || "";
    }

    // HIDE UNSUPPORTED STATIC LABELS

    const diagramLabels = card.querySelector(".pd-diagram-labels");

    if (diagramLabels) {
      diagramLabels.style.display = "none";
    }

    console.log("Structural Diagram loaded successfully");
  }
  // =========================================
  // RENDER MATERIALITY & ENGINEERING
  // =========================================

  function renderMaterialityEngineering(projectData) {
    const section = document.getElementById("pdMaterialSection");

    const title = document.getElementById("projectMaterialTitle");

    const intro = document.getElementById("projectMaterialIntro");

    const grid = document.getElementById("projectMaterialGrid");

    if (!section || !title || !intro || !grid) {
      return;
    }

    // GET MATERIALITY DATA

    const material = projectData.materiality_engineering;

    if (!material) {
      section.hidden = true;

      return;
    }

    // SECTION TITLE

    title.textContent = material.title || "";

    // SECTION DESCRIPTION

    intro.textContent = material.description || "";

    // CLEAR EXISTING CARDS

    grid.replaceChildren();

    // GET MATERIAL FEATURES

    const features = Array.isArray(material.features) ? material.features : [];

    // GENERATE DYNAMIC CARDS

    features.forEach((feature, index) => {
      // CARD

      const card = document.createElement("article");

      card.className = "pd-material-card";

      // CARD HEADER

      const header = document.createElement("div");

      header.className = "pd-material-card-header";

      // MATERIAL ICON

      if (feature.image) {
        const icon = document.createElement("img");

        icon.className = "pd-material-icon";

        icon.src = feature.image;

        icon.alt = "";

        icon.loading = "lazy";

        header.appendChild(icon);
      }

      // CARD NUMBER

      const number = document.createElement("span");

      number.className = "pd-material-number";

      number.textContent = String(index + 1).padStart(2, "0");

      header.appendChild(number);

      // CARD TITLE

      const cardTitle = document.createElement("h3");

      cardTitle.className = "pd-material-card-title";

      cardTitle.textContent = feature.name || "";

      // CARD DESCRIPTION

      const description = document.createElement("p");

      description.className = "pd-material-card-description";

      description.textContent = feature.description || "";

      // APPEND CARD CONTENT

      card.append(header, cardTitle, description);

      // APPEND CARD TO GRID

      grid.appendChild(card);
    });

    // DISPLAY SECTION

    grid.hidden = features.length === 0;

    section.hidden = !(
      material.title ||
      material.description ||
      features.length
    );

    console.log("Materiality & Engineering loaded successfully");
  }

  // =========================================
  // RENDER SPATIAL GALLERY
  // =========================================

  function renderSpatialGallery(projectData) {
    const section = document.getElementById("pdGallerySection");

    const title = document.getElementById("projectGalleryTitle");

    const grid = document.getElementById("projectGalleryGrid");

    if (!section || !title || !grid) {
      return;
    }

    // GET GALLERY DATA

    const gallery = projectData.gallery;

    if (!gallery) {
      section.hidden = true;

      return;
    }

    // GALLERY TITLE

    title.textContent = gallery.gallery_title || "";

    // CLEAR EXISTING GALLERY

    grid.replaceChildren();

    // GET GALLERY IMAGES

    const images = Array.isArray(gallery.images)
      ? gallery.images.filter((item) => item?.image)
      : [];

    if (images.length === 0) {
      section.hidden = true;

      return;
    }

    // CREATE GALLERY CARD

    function createGalleryCard(item, isLarge) {
      const card = document.createElement("figure");

      card.className = isLarge
        ? "pd-gallery-card pd-gallery-large"
        : "pd-gallery-card pd-gallery-small";

      // GALLERY IMAGE

      const image = document.createElement("img");

      image.className = "pd-gallery-image";

      image.src = item.image;

      image.alt = item.description || item.title || "Project gallery image";

      image.loading = "lazy";

      // GRADIENT OVERLAY

      const gradient = document.createElement("div");

      gradient.className = "pd-gallery-gradient";

      gradient.setAttribute("aria-hidden", "true");

      // GLASS CAPTION

      const caption = document.createElement("figcaption");

      caption.className = "pd-gallery-caption";

      const content = document.createElement("div");

      content.className = "pd-gallery-caption-content";

      // IMAGE LABEL

      const label = document.createElement("span");

      label.className = "pd-gallery-caption-label";

      label.textContent = item.title || "";

      // IMAGE DESCRIPTION

      const captionTitle = document.createElement("h3");

      captionTitle.className = "pd-gallery-caption-title";

      captionTitle.textContent = item.description || "";

      // APPEND CONTENT

      content.append(label, captionTitle);

      caption.appendChild(content);

      card.append(image, gradient, caption);

      return card;
    }

    // GENERATE GALLERY LAYOUT
    // ONE LARGE IMAGE + TWO SMALL IMAGES

    for (let i = 0; i < images.length; i += 3) {
      const group = images.slice(i, i + 3);

      // LEFT LARGE IMAGE

      const largeCard = createGalleryCard(group[0], true);

      if (group.length === 1) {
        largeCard.style.gridColumn = "1 / -1";
      }

      grid.appendChild(largeCard);

      // RIGHT SIDE IMAGES

      if (group.length > 1) {
        const side = document.createElement("div");

        side.className = "pd-gallery-side";

        if (group.length === 2) {
          side.style.gridTemplateRows = "1fr";
        }

        group.slice(1).forEach((item) => {
          const smallCard = createGalleryCard(item, false);

          side.appendChild(smallCard);
        });

        grid.appendChild(side);
      }
    }

    // DISPLAY GALLERY SECTION

    section.hidden = false;

    console.log("Spatial Gallery loaded successfully");
  }
  // =========================================
  // RENDER NEXT DEVELOPMENT
  // =========================================

  async function renderNextDevelopment(currentProjectId) {
    const section = document.getElementById("pdNextSection");

    const link = document.getElementById("pd-next-link");

    const title = document.getElementById("pd-next-title");

    const description = document.getElementById("pd-next-description");

    if (!section || !link || !title || !description) {
      return;
    }

    section.hidden = true;

    try {
      // FETCH ALL PROJECTS

      const response = await fetch(`${API_BASE_URL}/api/projects/`, {
        method: "GET",
        headers: {
          Accept: "application/json",
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
      }

      const result = await response.json();

      if (result.status === false || !Array.isArray(result.data)) {
        throw new Error("Unable to retrieve projects.");
      }

      // GET VALID PROJECTS

      const projects = result.data.filter((project) => project?.id);

      if (projects.length < 2) {
        return;
      }

      // FIND CURRENT PROJECT

      const currentIndex = projects.findIndex(
        (project) => String(project.id) === String(currentProjectId),
      );

      // FIND NEXT PROJECT

      let nextProject;

      if (currentIndex === -1) {
        nextProject = projects.find(
          (project) => String(project.id) !== String(currentProjectId),
        );
      } else {
        nextProject = projects[(currentIndex + 1) % projects.length];
      }

      if (!nextProject || String(nextProject.id) === String(currentProjectId)) {
        return;
      }

      // PROJECT TITLE

      title.textContent = nextProject.title || "Next Project";

      // PROJECT DESCRIPTION

      description.textContent = [
        nextProject.subcategory_name || nextProject.category,
        nextProject.city,
      ]
        .filter(Boolean)
        .join(" · ");

      // PROJECT DETAILS LINK

      link.href = `/projects/${encodeURIComponent(nextProject.id)}/`;

      // DISPLAY NEXT DEVELOPMENT

      section.hidden = false;

      console.log("Next Development:", nextProject);

      console.log("Next Development loaded successfully");
    } catch (error) {
      section.hidden = true;

      console.error("Next Development Error:", error);
    }
  }
  // =========================================
  // INITIALIZE PAGE
  // =========================================

  try {
    const project = await getProjectDetails(projectId);

    // HERO
    renderProject(project);

    // ARCHITECTURAL NARRATIVE
    renderArchitecturalNarrative(project);

    // STRUCTURAL DIAGRAM
    renderStructuralDiagram(project);

    // DISPLAY NARRATIVE SECTION

    const narrativeSection = document.getElementById("pdNarrativeSection");

    if (narrativeSection) {
      const hasNarrative = Boolean(project.structural_narrative?.[0]);

      const hasStructuralImage = Boolean(project.structural_images?.[0]);

      narrativeSection.hidden = !(hasNarrative || hasStructuralImage);
    }

    // MATERIALITY & ENGINEERING
    renderMaterialityEngineering(project);

    // SPATIAL GALLERY
    renderSpatialGallery(project);

    // NEXT DEVELOPMENT
    await renderNextDevelopment(projectId);

    console.log("Project Details loaded successfully");
  } catch (error) {
    [
      "pdHero",
      "pdNarrativeSection",
      "pdMaterialSection",
      "pdGallerySection",
      "pdNextSection",
    ].forEach((id) => {
      const section = document.getElementById(id);

      if (section) {
        section.hidden = true;
      }
    });

    message.hidden = false;

    message.textContent = error.message || "Unable to load project details.";

    console.error("Project Details Error:", error);
  }
});
