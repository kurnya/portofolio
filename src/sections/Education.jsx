import Rich from "../components/Rich";
import SectionHeading from "../components/SectionHeading";

export default function Education({ items, heading }) {
  return (
    <section id="education" className="sec">
      <div className="wrap">
        <SectionHeading index="02" label="Pendidikan">
          <Rich text={heading} />
        </SectionHeading>

        <div className="tl" data-reveal="">
          {items.map((item) => {
            const current = Boolean(item.status);
            const detail = [item.school, item.note].filter(Boolean);
            return (
              <div key={item.id} className={`tl-item ${current ? "now" : ""}`}>
                <span className={`pill ${current ? "live" : ""}`}>
                  {current ? <i /> : null}
                  {current ? `${item.years} · ${item.status}` : item.years}
                </span>
                <h3>{item.program}</h3>
                <p>
                  {detail.length > 0
                    ? detail.map((line, i) => (
                        <span key={line}>
                          {i > 0 ? <br /> : null}
                          {line}
                        </span>
                      ))
                    : item.title}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
