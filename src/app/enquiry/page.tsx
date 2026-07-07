"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { FloatingShape } from "@/components/ui/FloatingShapes";
import "./enquiry.scss";

/* === Types === */
interface FormData {
  childName: string;
  nickname: string;
  dob: string;
  avatar: string;
  program: string;
  parentName: string;
  relation: string;
  phone: string;
  email: string;
  interests: string[];
  notes: string;
}

type Errors = Partial<Record<keyof FormData, string>>;

/* === Constants === */
const AVATARS = [
  { id: "astronaut", emoji: "\uD83D\uDE80", label: "Astronaut" },
  { id: "dino", emoji: "\uD83E\uDD95", label: "Dino" },
  { id: "unicorn", emoji: "\uD83E\uDD84", label: "Unicorn" },
  { id: "artist", emoji: "\uD83C\uDFA8", label: "Artist" },
  { id: "scientist", emoji: "\uD83D\uDD2C", label: "Scientist" },
];

const PROGRAMS = [
  { id: "playgroup", emoji: "🧸", name: "Playgroup", age: "1.5 - 2.5 yrs" },
  { id: "nursery", emoji: "🌱", name: "Nursery", age: "2.5 - 3.5 yrs" },
  { id: "pre-kg", emoji: "🚀", name: "Pre-KG", age: "3.5 - 4.5 yrs" },
  { id: "lkg", emoji: "🅰️", name: "LKG", age: "4.5 - 5.5 yrs" },
  { id: "ukg", emoji: "🎓", name: "UKG", age: "5.5 - 6.5 yrs" },
];

const INTERESTS = [
  { id: "painting", emoji: "\uD83D\uDD8C\uFE0F", label: "Painting" },
  { id: "puzzles", emoji: "\uD83E\uDDE9", label: "Puzzles" },
  { id: "gardening", emoji: "\uD83C\uDF31", label: "Gardening" },
  { id: "storytime", emoji: "\uD83D\uDCDA", label: "Story Time" },
  { id: "music", emoji: "\uD83C\uDFB5", label: "Music" },
  { id: "dancing", emoji: "\uD83D\uDC83", label: "Dancing" },
  { id: "building", emoji: "\uD83E\uDDF1", label: "Building" },
  { id: "nature", emoji: "\uD83C\uDF3F", label: "Nature" },
  { id: "cooking", emoji: "\uD83C\uDF73", label: "Cooking" },
];

const STEPS = [
  { emoji: "\uD83C\uDF1F", label: "Explorer", title: "Meet the Little Explorer!", subtitle: "Tell us about your tiny star — we cannot wait to hear their name!" },
  { emoji: "\uD83D\uDCDA", label: "Program", title: "Pick a Program!", subtitle: "Which adventure suits your little one? Pick the perfect class!" },
  { emoji: "\uD83D\uDC68\u200D\uD83D\uDC69\u200D\uD83D\uDC67", label: "Parents", title: "Parent / Guardian Details", subtitle: "So we can stay connected with you!" },
  { emoji: "\u2B50", label: "Superpowers", title: "What are their Superpowers?", subtitle: "Select your explorer's favourite activities — tick all that apply!" },
];

const CONFETTI_COLORS = ["#ffc107", "#d3121b", "#0099d8", "#6fa618", "#ec4899", "#a855f7"];

/* === Confetti === */
function Confetti() {
  const [pieces, setPieces] = useState<
    { id: number; left: number; color: string; delay: number; duration: number; size: number }[]
  >([]);

  useEffect(() => {
    const newPieces = Array.from({ length: 60 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
      delay: Math.random() * 1.5,
      duration: 2.5 + Math.random() * 2,
      size: 8 + Math.random() * 10,
    }));
    setPieces(newPieces);
  }, []);

  return (
    <div className="confetti-container" aria-hidden="true">
      {pieces.map((piece) => (
        <div
          key={piece.id}
          className="confetti-piece"
          style={{
            left: `${piece.left}%`,
            backgroundColor: piece.color,
            width: piece.size,
            height: piece.size,
            animationDelay: `${piece.delay}s`,
            animationDuration: `${piece.duration}s`,
            borderRadius: Math.random() > 0.5 ? "50%" : "2px",
          }}
        />
      ))}
    </div>
  );
}

/* === Main Page === */
export default function EnquiryPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [formData, setFormData] = useState<FormData>({
    childName: "", nickname: "", dob: "", avatar: "", program: "",
    parentName: "", relation: "", phone: "", email: "", interests: [], notes: "",
  });

  const update = (field: keyof FormData, value: string | string[]) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const toggleInterest = (id: string) => {
    setFormData((prev) => ({
      ...prev,
      interests: prev.interests.includes(id)
        ? prev.interests.filter((i) => i !== id)
        : [...prev.interests, id],
    }));
  };

  const validate = (): boolean => {
    const newErrors: Errors = {};
    if (currentStep === 0) {
      if (!formData.childName.trim()) newErrors.childName = "We need your little explorer's name!";
      if (!formData.dob) newErrors.dob = "How old is your little star?";
      if (!formData.avatar) newErrors.avatar = "Every explorer needs a spirit avatar! Pick one";
    }
    if (currentStep === 1) {
      if (!formData.program) newErrors.program = "Every adventure has a starting point - pick a program!";
    }
    if (currentStep === 2) {
      if (!formData.parentName.trim()) newErrors.parentName = "We need a superhero guardian's name!";
      if (!formData.phone.trim()) newErrors.phone = "How do we reach you?";
      if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
        newErrors.email = "That email looks a little wobbly";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const scrollToForm = () => {
    if (window.innerWidth < 768 && containerRef.current) {
      containerRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleNext = () => {
    if (!validate()) return;
    setCurrentStep((s) => s + 1);
    scrollToForm();
  };

  const handleBack = () => {
    setCurrentStep((s) => s - 1);
    scrollToForm();
  };

  const handleSubmit = () => {
    const selectedProgram = PROGRAMS.find((p) => p.id === formData.program);
    const selectedAvatar = AVATARS.find((a) => a.id === formData.avatar);

    // Format interests with emojis
    const selectedInterests = formData.interests
      .map((intId) => {
        const item = INTERESTS.find((i) => i.id === intId);
        return item ? `${item.emoji} ${item.label}` : intId;
      })
      .join("  |  ");

    // Format DOB as human-readable and compute age
    const dobDate = new Date(formData.dob);
    const dobFormatted = dobDate.toLocaleDateString("en-IN", { day: "2-digit", month: "long", year: "numeric" });
    const ageMs = Date.now() - dobDate.getTime();
    const ageYears = Math.floor(ageMs / (1000 * 60 * 60 * 24 * 365.25));
    const ageMonths = Math.floor(((ageMs / (1000 * 60 * 60 * 24 * 365.25)) % 1) * 12);
    const ageStr = ageYears > 0 ? `${ageYears} yr${ageYears > 1 ? "s" : ""} ${ageMonths} mo` : `${ageMonths} months`;

    // Build WhatsApp message
    const D = "━━━━━━━━━━━━━━━━━━━━━━";
    const lines: string[] = [
      `🏫 *NEW ENQUIRY — Tiny Learners PlaySchl*`,
      D,
      ``,
      `👶 *CHILD DETAILS*`,
      `• Name:    *${formData.childName}*${formData.nickname ? `  _(${formData.nickname})_` : ""}`,
      `• DOB:     ${dobFormatted}`,
      `• Age:     ${ageStr}`,
      `• Avatar:  ${selectedAvatar ? `${selectedAvatar.emoji} ${selectedAvatar.label}` : "—"}`,
      ``,
      D,
      ``,
      `📚 *PROGRAM INTEREST*`,
      `• ${selectedProgram ? `*${selectedProgram.name}*  (${selectedProgram.age})  ${selectedProgram.emoji}` : formData.program}`,
      ``,
      D,
      ``,
      `👨‍👩‍👧 *PARENT / GUARDIAN*`,
      `• Name:     *${formData.parentName}*`,
      `• Relation: ${formData.relation ? formData.relation.charAt(0).toUpperCase() + formData.relation.slice(1) : "Parent"}`,
      `• Phone:    ${formData.phone}`,
      ...(formData.email ? [`• Email:    ${formData.email}`] : []),
      ``,
      ...(selectedInterests
        ? [D, ``, `⭐ *CHILD'S INTERESTS*`, selectedInterests, ``]
        : []),
      ...(formData.notes.trim()
        ? [D, ``, `📝 *ADDITIONAL NOTES*`, `_${formData.notes.trim()}_`, ``]
        : []),
      D,
      `_Submitted via Tiny Learners website enquiry form_`,
    ];

    const message = lines.join("\n");

    // Open WhatsApp
    const phoneNumber = "917013717903";
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");

    // Save locally
    const submission = { ...formData, submittedAt: new Date().toISOString(), id: `TL-${Date.now()}` };
    try {
      const existing = JSON.parse(localStorage.getItem("tl_enquiries") || "[]");
      localStorage.setItem("tl_enquiries", JSON.stringify([...existing, submission]));
    } catch { /* localStorage not available */ }

    setSubmitted(true);
    scrollToForm();
  };

  const stepVariants = {
    enter: { opacity: 0, y: 10, scale: 0.98 },
    center: { opacity: 1, y: 0, scale: 1 },
    exit: { opacity: 0, y: -10, scale: 0.98 },
  };

  return (
    <div className="admission-page">
      <FloatingShape type="ring" colorVar="var(--logo-yellow)" size={90} top="8%" left="2%" duration={10} delay={0} />
      <FloatingShape type="triangle" colorVar="var(--logo-blue)" size={70} top="15%" right="3%" duration={12} delay={2} />
      <FloatingShape type="squiggle" colorVar="var(--logo-red)" size={80} bottom="15%" left="1%" duration={9} delay={1} />
      <FloatingShape type="cloud" colorVar="var(--logo-green)" size={100} bottom="20%" right="2%" duration={14} delay={3} />
      <FloatingShape type="rainbow" colorVar="var(--logo-yellow)" size={80} top="50%" left="1%" duration={16} delay={4} />
      <FloatingShape type="pencil" colorVar="var(--logo-blue)" size={70} top="35%" right="1%" duration={11} delay={1.5} />

      {submitted ? (
        <>
          <Confetti />
          <motion.div
            className="admission-card"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, type: "spring", bounce: 0.4 }}
          >
            <div className="admission-success" aria-live="polite">
              <motion.span
                className="success-graphic"
                initial={{ scale: 0, rotate: -30 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ duration: 0.6, delay: 0.2, type: "spring", bounce: 0.5 }}
              >
                {"💬"}
              </motion.span>
              <motion.h2 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
                WhatsApp is Ready!
              </motion.h2>
              <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55 }}>
                Your enquiry details have been formatted and a WhatsApp chat has been opened.{" "}
                <strong>Just hit &apos;Send&apos; in WhatsApp to complete your enquiry!</strong>
              </motion.p>
              <motion.div className="success-info-card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }}>
                <div className="success-info-row">
                  <span>{"👶"}</span>
                  <span>{formData.childName}{formData.nickname ? ` (${formData.nickname})` : ""}</span>
                </div>
                <div className="success-info-row">
                  <span>{"📚"}</span>
                  <span>{PROGRAMS.find((p) => p.id === formData.program)?.name || formData.program}</span>
                </div>
                <div className="success-info-row">
                  <span>{"📞"}</span>
                  <span>{formData.phone}</span>
                </div>
              </motion.div>
              <motion.div className="success-actions" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.85 }}>
                <Link href="/" className="btn-home">Back to Home</Link>
                <button
                  type="button"
                  onClick={handleSubmit}
                  className="btn-home"
                  style={{ background: "var(--logo-green)", border: "none", cursor: "pointer" }}
                >
                  💬 Resend on WhatsApp
                </button>
              </motion.div>
            </div>
          </motion.div>
        </>
      ) : (
        <>
          <motion.div className="admission-header" initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="section-tag">
              <span>{"🎈"}</span> Send Us an Enquiry
            </div>
            <h1>Enquire <em>Now!</em></h1>
            <p>Just 4 quick steps — we&apos;ll receive your details directly on WhatsApp!</p>
          </motion.div>

          <div ref={containerRef} className="admission-content-area">
            <div className="admission-progress desktop-only" role="progressbar" aria-valuenow={currentStep + 1} aria-valuemin={1} aria-valuemax={4}>
              {STEPS.map((step, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", flex: i < STEPS.length - 1 ? 1 : undefined }}>
                  <div className={`progress-step${i < currentStep ? " completed" : ""}${i === currentStep ? " active" : ""}`}>
                    <div className="progress-step-dot">{i < currentStep ? "\u2713" : step.emoji}</div>
                    <span className="progress-step-label">{step.label}</span>
                  </div>
                  {i < STEPS.length - 1 && (
                    <div className="progress-connector" style={{ flex: 1 }}>
                      <div className="progress-connector-fill" style={{ width: i < currentStep ? "100%" : "0%" }} />
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="mobile-stepper mobile-only">
              <div className="mobile-stepper-meta">
                <span>Step {currentStep + 1} of 4</span>
                <span>{Math.round(((currentStep + 1) / 4) * 100)}%</span>
              </div>
              <div className="mobile-stepper-bar">
                <div className="mobile-stepper-fill" style={{ width: `${((currentStep + 1) / 4) * 100}%` }} />
              </div>
              <div className="mobile-stepper-title">
                {STEPS[currentStep].title}
              </div>
            </div>

          <div className="admission-card">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep}
                variants={stepVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
              >
                <div className="step-header">
                  <span className="step-emoji">{STEPS[currentStep].emoji}</span>
                  <h2>{STEPS[currentStep].title}</h2>
                  <p>{STEPS[currentStep].subtitle}</p>
                </div>

                {currentStep === 0 && (
                  <div>
                    <div className="form-row">
                      <div className="form-group">
                        <label className="form-label" htmlFor="childName">Child&apos;s Name *</label>
                        <input id="childName" className={`form-input${errors.childName ? " has-error" : ""}`} type="text" placeholder="e.g. Aarav, Priya..." value={formData.childName} onChange={(e) => update("childName", e.target.value)} autoComplete="given-name" />
                        {errors.childName && <p className="field-error">{errors.childName}</p>}
                      </div>
                      <div className="form-group">
                        <label className="form-label" htmlFor="nickname">Nickname (optional)</label>
                        <input id="nickname" className="form-input" type="text" placeholder="What do you call them?" value={formData.nickname} onChange={(e) => update("nickname", e.target.value)} />
                      </div>
                    </div>
                    <div className="form-group">
                      <label className="form-label" htmlFor="dob">Date of Birth *</label>
                      <input id="dob" className={`form-input${errors.dob ? " has-error" : ""}`} type="date" value={formData.dob} onChange={(e) => update("dob", e.target.value)} max={new Date().toISOString().split("T")[0]} />
                      {errors.dob && <p className="field-error">{errors.dob}</p>}
                    </div>
                    <div className="form-group">
                      <label className="form-label">Pick a Spirit Avatar *</label>
                      <div className="avatar-picker">
                        {AVATARS.map((av) => (
                          <button key={av.id} type="button" className={`avatar-btn${formData.avatar === av.id ? " selected" : ""}`} onClick={() => update("avatar", av.id)} aria-pressed={formData.avatar === av.id} aria-label={av.label}>
                            <span className="avatar-emoji">{av.emoji}</span>
                            <span className="avatar-label">{av.label}</span>
                          </button>
                        ))}
                      </div>
                      {errors.avatar && <p className="field-error" style={{ justifyContent: "center" }}>{errors.avatar}</p>}
                    </div>
                  </div>
                )}

                {currentStep === 1 && (
                  <div>
                    <div className="form-group">
                      <label className="form-label">Choose a Program *</label>
                      <div className="program-cards">
                        {PROGRAMS.map((prog) => (
                          <button key={prog.id} type="button" className={`program-card${formData.program === prog.id ? " selected" : ""}`} onClick={() => update("program", prog.id)} aria-pressed={formData.program === prog.id}>
                            <span className="program-card-emoji">{prog.emoji}</span>
                            <span className="program-card-name">{prog.name}</span>
                            <span className="program-card-age">{prog.age}</span>
                            {formData.program === prog.id && (
                              <span className="program-card-check" aria-hidden="true">✓</span>
                            )}
                          </button>
                        ))}
                      </div>
                      {errors.program && <p className="field-error" style={{ justifyContent: "center", marginTop: 12 }}>{errors.program}</p>}
                    </div>
                  </div>
                )}

                {currentStep === 2 && (
                  <div>
                    <div className="form-row">
                      <div className="form-group">
                        <label className="form-label" htmlFor="parentName">Guardian Name *</label>
                        <input id="parentName" className={`form-input${errors.parentName ? " has-error" : ""}`} type="text" placeholder="Your full name" value={formData.parentName} onChange={(e) => update("parentName", e.target.value)} autoComplete="name" />
                        {errors.parentName && <p className="field-error">{errors.parentName}</p>}
                      </div>
                      <div className="form-group">
                        <label className="form-label" htmlFor="relation">Relation</label>
                        <select id="relation" className="form-input" value={formData.relation} onChange={(e) => update("relation", e.target.value)}>
                          <option value="">Select...</option>
                          <option value="mother">Mother</option>
                          <option value="father">Father</option>
                          <option value="grandparent">Grandparent</option>
                          <option value="guardian">Guardian</option>
                          <option value="other">Other</option>
                        </select>
                      </div>
                    </div>
                    <div className="form-row">
                      <div className="form-group">
                        <label className="form-label" htmlFor="phone">Phone Number *</label>
                        <input id="phone" className={`form-input${errors.phone ? " has-error" : ""}`} type="tel" placeholder="+91 XXXXX XXXXX" value={formData.phone} onChange={(e) => update("phone", e.target.value)} autoComplete="tel" />
                        {errors.phone && <p className="field-error">{errors.phone}</p>}
                      </div>
                      <div className="form-group">
                        <label className="form-label" htmlFor="email">Email (optional)</label>
                        <input id="email" className={`form-input${errors.email ? " has-error" : ""}`} type="email" placeholder="hello@example.com" value={formData.email} onChange={(e) => update("email", e.target.value)} autoComplete="email" />
                        {errors.email && <p className="field-error">{errors.email}</p>}
                      </div>
                    </div>
                  </div>
                )}

                {currentStep === 3 && (
                  <div>
                    <div className="form-group">
                      <label className="form-label">Favourite Activities (Pick as many as you like!)</label>
                      <div className="interest-grid">
                        {INTERESTS.map((interest) => (
                          <button key={interest.id} type="button" className={`interest-btn${formData.interests.includes(interest.id) ? " selected" : ""}`} onClick={() => toggleInterest(interest.id)} aria-pressed={formData.interests.includes(interest.id)}>
                            <span className="interest-emoji">{interest.emoji}</span>
                            <span className="interest-label">{interest.label}</span>
                            {formData.interests.includes(interest.id) && (
                              <span className="interest-check" aria-hidden="true">✓</span>
                            )}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div className="form-group">
                      <label className="form-label" htmlFor="notes">Anything Else We Should Know?</label>
                      <textarea id="notes" className="form-textarea" placeholder="Allergies, special needs, favourite story, or just a fun fact about your little one..." value={formData.notes} onChange={(e) => update("notes", e.target.value)} rows={4} />
                    </div>
                  </div>
                )}

                <div className="form-nav">
                  {currentStep > 0 ? (
                    <button type="button" className="btn-back" onClick={handleBack}>
                      <span className="btn-back-icon" aria-hidden="true">←</span> Back
                    </button>
                  ) : (
                    <div />
                  )}
                  {currentStep < STEPS.length - 1 ? (
                    <button type="button" className="btn-next" onClick={handleNext} id={`step-next-${currentStep}`}>
                      {["Choose a Program", "Parent Details", "Almost There"][currentStep]} <span className="btn-next-icon" aria-hidden="true">→</span>
                    </button>
                  ) : (
                    <button type="button" className="btn-next btn-submit" onClick={handleSubmit} id="submit-enquiry">
                      💬 Send WhatsApp Enquiry <span className="btn-next-icon" aria-hidden="true">→</span>
                    </button>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
          </div>
        </>
      )}
    </div>
  );
}
