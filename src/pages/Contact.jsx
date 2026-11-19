import { useState } from "react";
import AutoVideo from "../components/AutoVideo.jsx";
import PageTitle from "../components/PageTitle.jsx";
import { SITE, FAQ, PROJECT_TYPES } from "../data.js";

/* No backend: submitting opens the visitor's mail app with the message filled in */
function onSubmit(e) {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(e.currentTarget));
  const body = `Name: ${d.name}\nCompany: ${d.company || "-"}\nEmail: ${d.email}\nProject type: ${d.type}\n\n${d.details}`;
  window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent("Project inquiry — " + d.type)}&body=${encodeURIComponent(body)}`;
}

function QA({ q, a, defaultOpen }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className={`qa${open ? " open" : ""}`}>
      <button onClick={() => setOpen(o => !o)} aria-expanded={open}>{q}</button>
      <div className="a"><div><p>{a}</p></div></div>
    </div>
  );
}

export default function Contact() {
  return (
    <>
      <section className="page-hero">
        <PageTitle num="003" tag="Let’s build">Contact</PageTitle>
      </section>

      <section className="section contact-body">
        <div className="c-vid rv">
          <AutoVideo src="/assets/wdvMzTfJ1IE_prev.mp4" poster="/assets/wdvMzTfJ1IE.jpg" />
          <div className="over">
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            <a href={SITE.whatsapp} target="_blank" rel="noopener">{SITE.phone}</a>
          </div>
        </div>

        <form className="form rv" onSubmit={onSubmit}>
          <div className="field"><label htmlFor="f1">Full Name</label><input id="f1" name="name" required /></div>
          <div className="field">
            <label htmlFor="f2">Company / Organization <span className="opt">(Optional)</span></label>
            <input id="f2" name="company" />
          </div>
          <div className="field"><label htmlFor="f3">Email Address</label><input id="f3" name="email" type="email" required /></div>
          <div className="field">
            <label htmlFor="f4">Project Type</label>
            <select id="f4" name="type" required defaultValue="">
              <option value="" disabled />
              {PROJECT_TYPES.map(t => <option key={t}>{t}</option>)}
            </select>
          </div>
          <div className="field"><label htmlFor="f5">Project Details</label><textarea id="f5" name="details" required /></div>
          <button className="submit mono" type="submit">Submit</button>
        </form>
      </section>

      <section className="section faq">
        <div className="rv">
          <p className="label mono">FAQ</p>
          <h2 className="h2">Common Questions<br />from Clients</h2>
        </div>
        <div className="faq-list rv">
          {FAQ.map(([q, a], i) => <QA key={q} q={q} a={a} defaultOpen={i === 0} />)}
        </div>
      </section>
    </>
  );
}
