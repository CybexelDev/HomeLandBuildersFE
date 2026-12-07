document.addEventListener("DOMContentLoaded", async () => {

    const API_BASE_URL =
        "https://homelandbuildersfe.onrender.com";

    const form = document.getElementById(
        "contactInquiryForm"
    );

    const projectOptions = document.getElementById(
        "contactProjectOptions"
    );

    const projectMessage = document.getElementById(
        "contactProjectMessage"
    );

    const budgetSelect = document.getElementById(
        "budget"
    );

    const budgetMessage = document.getElementById(
        "contactBudgetMessage"
    );

    if (
        !form ||
        !projectOptions ||
        !projectMessage ||
        !budgetSelect ||
        !budgetMessage
    ) return;

    const submitButton = form.querySelector(
        'button[type="submit"]'
    );

    submitButton.disabled = true;



    // =========================================
    // COMMON GET API FUNCTION
    // =========================================

async function getAPIData(path) {

    const endpoint = `${API_BASE_URL}${path}`;

    console.log("Contact API:", endpoint);

    const response = await fetch(endpoint, {

        method: "GET",

        headers: {
            "Accept": "application/json"
        }

    });

    if (!response.ok) {

        throw new Error(
            `HTTP Error: ${response.status}`
        );

    }

    const result = await response.json();

    console.log("Contact API Response:", result);

    if (
        result.status !== true ||
        !Array.isArray(result.data)
    ) {

        throw new Error(
            result.message || "Unable to load data."
        );

    }

    return result.data;

}


    // =========================================
    // PROJECT TYPES API
    // =========================================

    async function loadProjectTypes() {

        try {

            const projectTypes = await getAPIData(
                "/api/contact/project-types/"
            );

            projectOptions.replaceChildren();

            const validTypes = projectTypes.filter(
                type => type?.id != null && type?.name
            );

            if (!validTypes.length) {

                throw new Error(
                    "No project types available."
                );

            }

            validTypes.forEach((projectType, index) => {

                const label = document.createElement(
                    "label"
                );

                label.className =
                    "contact-project-option";


                const input = document.createElement(
                    "input"
                );

                input.type = "radio";

                input.name = "project_type";

                input.value = projectType.id;

                input.required = true;

                input.checked = index === 0;

                input.defaultChecked = index === 0;


                const span = document.createElement(
                    "span"
                );

                span.textContent = projectType.name;


                label.append(input, span);

                projectOptions.appendChild(label);

            });

            projectMessage.hidden = true;

            console.log(
                "Contact Project Types loaded successfully"
            );

            console.log(
                "Total Project Types:",
                validTypes.length
            );

            return true;

        } catch (error) {

            projectMessage.hidden = false;

            projectMessage.textContent =
                error.message ||
                "Unable to load project types.";

            console.error(
                "Contact Project Types Error:",
                error
            );

            return false;

        }

    }


    // =========================================
    // BUDGET CHOICES API
    // =========================================

    async function loadBudgetChoices() {

        try {

            const budgetChoices = await getAPIData(
                "/api/contact/budget-choices/"
            );

            budgetSelect.replaceChildren();

            const validChoices = budgetChoices.filter(
                choice => choice?.value && choice?.label
            );

            if (!validChoices.length) {

                throw new Error(
                    "No budget choices available."
                );

            }


            // DEFAULT PLACEHOLDER

            const placeholder = document.createElement(
                "option"
            );

            placeholder.value = "";

            placeholder.textContent =
                "Select Estimated Budget";

            placeholder.disabled = true;

            placeholder.selected = true;

            placeholder.defaultSelected = true;

            budgetSelect.appendChild(placeholder);


            // DYNAMIC BUDGET OPTIONS

            validChoices.forEach(choice => {

                const option = document.createElement(
                    "option"
                );

                option.value = choice.value;

                option.textContent = choice.label;

                budgetSelect.appendChild(option);

            });

            budgetSelect.disabled = false;

            budgetMessage.hidden = true;

            console.log(
                "Contact Budget Choices loaded successfully"
            );

            console.log(
                "Total Budget Choices:",
                validChoices.length
            );

            return true;

        } catch (error) {

            budgetSelect.disabled = true;

            budgetSelect.replaceChildren(
                new Option("Budget ranges unavailable", "")
            );

            budgetMessage.hidden = false;

            budgetMessage.textContent =
                error.message ||
                "Unable to load budget choices.";

            console.error(
                "Contact Budget Choices Error:",
                error
            );

            return false;

        }

    }


    // =========================================
    // INITIALIZE CONTACT PAGE
    // =========================================

    const [projectTypesLoaded, budgetChoicesLoaded] =
        await Promise.all([

            loadProjectTypes(),

            loadBudgetChoices()

        ]);

if (projectTypesLoaded && budgetChoicesLoaded) {

    submitButton.disabled = false;

    console.log(
        "Contact Form Options loaded successfully"
    );

}

});
// =============================================
// CONTACT FORM - POST API INTEGRATION
// =============================================

document.addEventListener("DOMContentLoaded", () => {

    const API_BASE_URL =
        "https://homelandbuildersfe.onrender.com";

    const form = document.getElementById(
        "contactInquiryForm"
    );

    const message = document.getElementById(
        "contactFormMessage"
    );

    if (!form || !message) return;

    const submitButton = form.querySelector(
        'button[type="submit"]'
    );

    const buttonText = submitButton.querySelector("span");

    const originalText = buttonText.textContent;


    // =========================================
    // SUCCESS / ERROR MESSAGE
    // =========================================

    function showMessage(text, type) {

        message.textContent = text;

        message.className =
            `contact-form-message ${type}`;

        message.hidden = false;

    }


    // =========================================
    // CONTACT FORM SUBMISSION
    // =========================================

    form.addEventListener("submit", async (event) => {

        event.preventDefault();

        if (submitButton.disabled) return;

        message.hidden = true;

        const formData = new FormData(form);


        // PREPARE API PAYLOAD

        const payload = {

            full_name: String(
                formData.get("full_name") || ""
            ).trim(),

            email: String(
                formData.get("email") || ""
            ).trim(),

            project_type: Number(
                formData.get("project_type")
            ),

            project_location: String(
                formData.get("project_location") || ""
            ).trim(),

            estimated_budget: String(
                formData.get("estimated_budget") || ""
            ),

            project_brief: String(
                formData.get("project_brief") || ""
            ).trim()

        };


        // =====================================
        // VALIDATION
        // =====================================

        if (
            !payload.full_name ||
            !payload.email ||
            !Number.isInteger(payload.project_type) ||
            payload.project_type <= 0 ||
            !payload.project_location ||
            !payload.estimated_budget ||
            !payload.project_brief
        ) {

            showMessage(
                "Please complete all required fields.",
                "error"
            );

            return;

        }


        // =====================================
        // LOADING STATE
        // =====================================

        submitButton.disabled = true;

        buttonText.textContent = "Submitting...";


try {

    const endpoint =
        `${API_BASE_URL}/api/contact/create/`;

    console.log(
        "Contact Submission API:",
        endpoint
    );



    const response = await fetch(endpoint, {

        method: "POST",

        headers: {
            "Accept": "application/json",
            "Content-Type": "application/json"
        },

        body: JSON.stringify(payload)

    });

    const result = await response.json();


    if (!response.ok) {
        console.error(
            "Backend Validation Errors:",
            JSON.stringify(result, null, 2)
        );
    }

    console.log(
        "Contact Response Status:",
        response.status
    );


            // HANDLE API ERROR

            if (!response.ok || result.status !== true) {

                throw new Error(

                    typeof result.message === "string"

                        ? result.message

                        : "Unable to submit contact enquiry."

                );

            }


            // =================================
            // SUCCESS
            // =================================

            showMessage(

                result.message ||
                "Your contact enquiry has been submitted successfully.",

                "success"

            );

            form.reset();

            console.log(
                "Contact enquiry submitted successfully"
            );


        } catch (error) {

            showMessage(

                error.message ||
                "Something went wrong. Please try again.",

                "error"

            );

            console.error(
                "Contact Submission Error:",
                error
            );


        } finally {

            submitButton.disabled = false;

            buttonText.textContent = originalText;

        }

    });

});