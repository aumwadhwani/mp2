// src/Gallery.tsx
import React, { useState } from "react";
import { Link } from "react-router-dom";
import type { Pokemon } from "./Pokeapi";

type CompareFilter = "all" | "attack_gt_defense" | "defense_gt_attack" | "equal";

export default function Gallery({ data }: { data: Pokemon[] }) {
  const [filter, setFilter] = useState<CompareFilter>("all");

  const filtered = data.filter((p) => {
    switch (filter) {
      case "attack_gt_defense":
        return p.attack > p.defense;
      case "defense_gt_attack":
        return p.defense > p.attack;
      case "equal":
        return p.attack === p.defense;
      default:
        return true; // show all!!!
    }
  });

  const orderIds = filtered.map((p) => p.id);

  return (
    <>
      <div className="galleryFilters">
        <label>
          Show:{" "}
          <select value={filter} onChange={(e) => setFilter(e.target.value as CompareFilter)}>
            <option value="all">All</option>
            <option value="attack_gt_defense">Attack &gt; Defense</option>
            <option value="defense_gt_attack">Defense &gt; Attack</option>
            <option value="equal">Attack = Defense</option>
          </select>
        </label>
      </div>

      <ul className="grid">
        {filtered.map((p) => (
          <li className="card" key={p.id}>
            <Link to={`/pokemon/${p.id}`} state={{ order: orderIds }} style={{ textDecoration: "none", color: "inherit" }}>
              <img className="galleryImg" src={p.image_link} alt={p.name} />
              <div className="galleryName">{p.name}</div>
              <div className="galleryStats">ATK {p.attack} | DEF {p.defense}</div>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
