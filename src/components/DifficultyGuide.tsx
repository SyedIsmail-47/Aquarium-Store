import { Link } from "react-router-dom";
import { difficultyGuides, type DemandLevel } from "../data/showcase";
import { catalog } from "../data/queries";
import { Co2Icon, FertilizerIcon, LightIcon } from "./Icons";

function Demand({
  label,
  value,
  icon,
}: {
  label: string;
  value: DemandLevel;
  icon: "light" | "co2" | "fertilizer";
}) {
  return (
    <div className="demand">
      <span className="demand-label">
        {icon === "light" ? <LightIcon /> : icon === "co2" ? <Co2Icon /> : <FertilizerIcon />}
        {label}
      </span>
      <span className="demand-dots" aria-hidden="true">
        {[1, 2, 3, 4, 5].map((step) => (
          <i key={step} className={step <= value ? "on" : ""} />
        ))}
      </span>
      <span className="visually-hidden">
        {label} demand {value} of 5
      </span>
    </div>
  );
}

export function DifficultyGuide() {
  return (
    <section className="section" aria-labelledby="difficulty-title">
      <div className="wrap difficulty-band">
        <div>
          <h2 id="difficulty-title">Choose plants by care</h2>
          <p className="section-lead">
            Plants do not all need the same tank. Some settle in with ordinary light. Others want
            stronger light, added CO2, and regular fertilizer. Open a group to see the plants on
            the current rate list.
          </p>
          <Link className="btn" to="/c/plants">
            See all plants
          </Link>
        </div>
        <div className="difficulty-grid">
          {difficultyGuides.map((guide) => {
            const count = catalog.products.filter(
              (product) => product.kind === "plant" && product.difficulty === guide.id,
            ).length;
            return (
              <Link
                key={guide.id}
                className={`difficulty-card difficulty-${guide.id}`}
                to={`/c/plants?difficulty=${guide.id}`}
              >
                <span className="difficulty-mark" aria-hidden="true">
                  {guide.title.slice(0, 1)}
                </span>
                <h3>{guide.title}</h3>
                <p>{guide.summary}</p>
                <Demand label="Light" value={guide.light} icon="light" />
                <Demand label="CO2" value={guide.co2} icon="co2" />
                <Demand label="Fertilizer" value={guide.fertilizer} icon="fertilizer" />
                <span className="difficulty-count">
                  {count === 0 ? "None on the current list" : `${count} plants`}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
