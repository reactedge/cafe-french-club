type ContactData = {
  title: string;
  intro: string;
  categories: { value: string; label: string }[];
  fields: { name: string; label: string; type?: string; required: boolean }[];
};

export default function ContactUsSSR({ data }: { data: ContactData }) {
  const { title, intro, categories, fields } = data;

  return (
    <div className="reactedge-contactus">
      <header className="intro">
        <h2 data-contact-title>{title}</h2>
        <p>{intro}</p>
      </header>
      <form className="contact" data-contact-form>
        <fieldset disabled>
          <label className="contact__field">
            Reason
            <select>
              <option value="">Select</option>
              {categories.map(({ value, label }) => (
                <option key={value} value={value}>{label}</option>
              ))}
            </select>
          </label>
          {fields.map(({ name, label, type, required }) => (
            <label key={name} className="contact__field">
              {label}
              {type === "textarea" ? (
                <textarea data-contact-field data-field-name={name} required={required} />
              ) : (
                <input data-contact-field data-field-name={name} type={type ?? "text"} required={required} />
              )}
            </label>
          ))}
          <button type="submit" data-contact-submit disabled>Send</button>
        </fieldset>
        <noscript>Enable JavaScript to complete verification and send your message.</noscript>
      </form>
    </div>
  );
}
