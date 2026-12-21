import { useEffect, useMemo, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { FiCheck, FiChevronDown, FiMail, FiMapPin, FiPhone, FiX } from "react-icons/fi";
import { Button } from "../../shared/Button.jsx";
import { Container } from "../../shared/Container.jsx";
import { SectionHeading } from "../../shared/SectionHeading.jsx";
import { useGsapContext } from "../../../hooks/useGsapContext.js";
import { contactDetails, formConfig } from "../../../utils/constant.jsx";

const initialValues = {
  budget: formConfig.budgetRanges[0] || "",
  company: "",
  email: "",
  message: "",
  name: "",
  services: [],
};

function buildSubmissionPayload(values) {
  const { services, ...rest } = values;

  return {
    ...rest,
    // Formspree-friendly string of every selected project type.
    service: services.length ? services.join(", ") : "",
    // Structured list for Formspree / webhook consumers.
    services,
  };
}

export function Contact({ defaultCategory = "" } = {}) {
  const location = useLocation();
  const sectionRef = useRef(null);
  const serviceMenuRef = useRef(null);
  const [errors, setErrors] = useState({});
  const [serviceCategory, setServiceCategory] = useState("");
  const [serviceMenuOpen, setServiceMenuOpen] = useState(false);
  const [status, setStatus] = useState({ message: "", type: "idle" });
  const [submitting, setSubmitting] = useState(false);
  const [values, setValues] = useState(initialValues);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const categoryParam = params.get("category") || defaultCategory;

    if (!categoryParam) {
      return;
    }

    const matchedCategory = formConfig.serviceCategories.find(
      (group) => group.category.toLowerCase() === categoryParam.toLowerCase(),
    );

    if (matchedCategory) {
      setServiceCategory(matchedCategory.category);
    }
  }, [defaultCategory, location.search]);

  const activeGroup = useMemo(
    () =>
      formConfig.serviceCategories.find(
        (group) => group.category === serviceCategory,
      ) || null,
    [serviceCategory],
  );

  const selectedInCategory = useMemo(() => {
    if (!activeGroup) {
      return 0;
    }

    return activeGroup.options.filter((option) =>
      values.services.includes(option),
    ).length;
  }, [activeGroup, values.services]);

  useEffect(() => {
    if (!serviceMenuOpen) {
      return undefined;
    }

    const handlePointerDown = (event) => {
      if (!serviceMenuRef.current?.contains(event.target)) {
        setServiceMenuOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setServiceMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [serviceMenuOpen]);

  useGsapContext(
    sectionRef,
    ({ gsap }) => {
      gsap.fromTo(
        ".contact-cards > *",
        { autoAlpha: 0, y: 18 },
        {
          autoAlpha: 1,
          duration: 0.65,
          ease: "power3.out",
          scrollTrigger: {
            start: "top 80%",
            trigger: ".contact-cards",
          },
          stagger: 0.08,
          y: 0,
        },
      );

      gsap.fromTo(
        ".contact-form",
        { autoAlpha: 0, y: 40 },
        {
          autoAlpha: 1,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            start: "top 82%",
            trigger: ".contact-form",
          },
          y: 0,
        },
      );
    },
    [],
  );

  const endpointReady = useMemo(
    () =>
      Boolean(formConfig.endpoint) &&
      !formConfig.endpoint.includes("REPLACE_WITH_FORM_ID"),
    [],
  );

  const selectedCount = values.services.length;

  const validate = () => {
    const nextErrors = {};

    if (!values.name.trim()) {
      nextErrors.name = "Please enter your name.";
    }

    if (!values.email.trim()) {
      nextErrors.email = "Please enter your email.";
    } else if (!/^\S+@\S+\.\S+$/.test(values.email)) {
      nextErrors.email = "Please enter a valid email address.";
    }

    if (!values.message.trim()) {
      nextErrors.message = "Please share a short project message.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: "" }));
  };

  const handleCategoryChange = (event) => {
    setServiceCategory(event.target.value);
    setServiceMenuOpen(false);
  };

  const toggleService = (option) => {
    setValues((current) => {
      const alreadySelected = current.services.includes(option);

      return {
        ...current,
        services: alreadySelected
          ? current.services.filter((service) => service !== option)
          : [...current.services, option],
      };
    });
  };

  const removeService = (option) => {
    setValues((current) => ({
      ...current,
      services: current.services.filter((service) => service !== option),
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus({ message: "", type: "idle" });

    if (!validate()) {
      return;
    }

    if (!endpointReady) {
      setStatus({
        message:
          "Replace the Formspree placeholder endpoint in src/utils/constant.jsx before enabling submissions.",
        type: "setup",
      });
      return;
    }

    setSubmitting(true);

    try {
      const response = await fetch(formConfig.endpoint, {
        body: JSON.stringify(buildSubmissionPayload(values)),
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        method: "POST",
      });

      if (!response.ok) {
        throw new Error("Form submission failed");
      }

      setValues(initialValues);
      setServiceCategory("");
      setServiceMenuOpen(false);
      setStatus({
        message: "Thanks. Your message has been sent.",
        type: "success",
      });
    } catch {
      setStatus({
        message: "Something went wrong while sending.",
        type: "error",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section ref={sectionRef} className="section contact-section" id="contact">
      <Container className="contact-grid">
        <div>
          <SectionHeading
            eyebrow="Contact"
            intro="A small, direct project brief is enough to start the conversation."
            title="Tell me what you are building."
          />

          <div className="contact-cards">
            {contactDetails.email ? (
              <a href={`mailto:${contactDetails.email}`}>
                <FiMail aria-hidden="true" />
                <span>{contactDetails.email}</span>
              </a>
            ) : null}
            {contactDetails.phone ? (
              <a href={`tel:${contactDetails.phone.replaceAll(" ", "")}`}>
                <FiPhone aria-hidden="true" />
                <span>{contactDetails.phone}</span>
              </a>
            ) : null}
            {contactDetails.location ? (
              <span>
                <FiMapPin aria-hidden="true" />
                {contactDetails.location}
              </span>
            ) : null}
          </div>
        </div>

        <form className="contact-form" noValidate onSubmit={handleSubmit}>
          <div className="form-row">
            <label htmlFor="name">Name</label>
            <input
              aria-describedby={errors.name ? "name-error" : undefined}
              aria-invalid={Boolean(errors.name)}
              id="name"
              name="name"
              type="text"
              value={values.name}
              onChange={handleChange}
            />
            {errors.name ? <p id="name-error">{errors.name}</p> : null}
          </div>

          <div className="form-row">
            <label htmlFor="email">Email</label>
            <input
              aria-describedby={errors.email ? "email-error" : undefined}
              aria-invalid={Boolean(errors.email)}
              id="email"
              name="email"
              type="email"
              value={values.email}
              onChange={handleChange}
            />
            {errors.email ? <p id="email-error">{errors.email}</p> : null}
          </div>

          <div className="form-row">
            <label htmlFor="company">Company or organization</label>
            <input
              id="company"
              name="company"
              type="text"
              value={values.company}
              onChange={handleChange}
            />
          </div>

          <div className="form-row service-picker">
            <div className="service-picker__header">
              <span className="service-picker__label" id="service-picker-label">
                What type of project do you need help with?
              </span>
              <p className="service-picker__helper" id="service-picker-helper">
                Select all that apply. Choose a category, then add services.
              </p>
            </div>

            <div className="form-row--split service-picker__selects">
              <div>
                <label htmlFor="service-category">Category</label>
                <select
                  aria-describedby="service-picker-helper"
                  id="service-category"
                  name="service-category"
                  value={serviceCategory}
                  onChange={handleCategoryChange}
                >
                  <option value="">Choose a category</option>
                  {formConfig.serviceCategories.map((group) => (
                    <option key={group.category} value={group.category}>
                      {group.category}
                    </option>
                  ))}
                </select>
              </div>

              <div className="service-picker__menu" ref={serviceMenuRef}>
                <span className="service-picker__field-label" id="service-option-label">
                  Service
                </span>
                <button
                  aria-controls="service-option-list"
                  aria-expanded={serviceMenuOpen}
                  aria-haspopup="listbox"
                  aria-labelledby="service-option-label"
                  className="service-picker__trigger"
                  disabled={!serviceCategory}
                  id="service-option"
                  type="button"
                  onClick={() => setServiceMenuOpen((open) => !open)}
                >
                  <span>
                    {!serviceCategory
                      ? "Select a category first"
                      : selectedInCategory > 0
                        ? `${selectedInCategory} selected in this category`
                        : "Select services"}
                  </span>
                  <FiChevronDown aria-hidden="true" />
                </button>

                {serviceMenuOpen && activeGroup ? (
                  <div
                    aria-labelledby="service-option-label"
                    className="service-picker__dropdown"
                    id="service-option-list"
                    role="listbox"
                    aria-multiselectable="true"
                  >
                    {activeGroup.options.map((option) => {
                      const checked = values.services.includes(option);
                      const optionId = `service-check-${option
                        .toLowerCase()
                        .replace(/[^a-z0-9]+/g, "-")}`;

                      return (
                        <label
                          className={`service-picker__check-option${checked ? " is-selected" : ""}`}
                          htmlFor={optionId}
                          key={option}
                        >
                          <input
                            checked={checked}
                            id={optionId}
                            name="services"
                            role="option"
                            aria-selected={checked}
                            type="checkbox"
                            value={option}
                            onChange={() => toggleService(option)}
                          />
                          <span
                            aria-hidden="true"
                            className="service-picker__checkbox"
                          >
                            {checked ? <FiCheck /> : null}
                          </span>
                          <span>{option}</span>
                        </label>
                      );
                    })}
                  </div>
                ) : null}
              </div>
            </div>

            {selectedCount > 0 ? (
              <div aria-live="polite" className="service-picker__selected">
                <p className="service-picker__selected-label">
                  Selected ({selectedCount})
                </p>
                <ul className="service-picker__selected-list">
                  {values.services.map((service) => (
                    <li key={service}>
                      <button
                        aria-label={`Remove ${service}`}
                        className="service-picker__selected-chip"
                        type="button"
                        onClick={() => removeService(service)}
                      >
                        <span>{service}</span>
                        <FiX aria-hidden="true" />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>

          <div className="form-row">
            <label htmlFor="budget">Budget range</label>
            <select
              id="budget"
              name="budget"
              value={values.budget}
              onChange={handleChange}
            >
              {formConfig.budgetRanges.map((range) => (
                <option key={range} value={range}>
                  {range}
                </option>
              ))}
            </select>
          </div>

          <div className="form-row">
            <label htmlFor="message">Project message</label>
            <textarea
              aria-describedby={errors.message ? "message-error" : undefined}
              aria-invalid={Boolean(errors.message)}
              id="message"
              name="message"
              rows={6}
              value={values.message}
              onChange={handleChange}
            />
            {errors.message ? <p id="message-error">{errors.message}</p> : null}
          </div>

          {status.message ? (
            <p className={`form-status form-status--${status.type}`}>
              {status.type === "error" && contactDetails.email ? (
                <>
                  {status.message}{" "}
                  <a className="text-link" href={`mailto:${contactDetails.email}`}>
                    Email {contactDetails.email}
                  </a>
                </>
              ) : (
                status.message
              )}
            </p>
          ) : null}

          <Button
            disabled={submitting}
            icon="none"
            type="submit"
            variant="primary"
          >
            {submitting ? "Sending..." : "Send project brief"}
          </Button>
        </form>
      </Container>
    </section>
  );
}
