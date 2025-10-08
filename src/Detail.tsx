import React from "react";
import { useParams, Link } from "react-router-dom";
import type { Pokemon } from "./Pokeapi";

export default function Detail({ data }: { data: Pokemon[] }) {
  const { id } = useParams<{ id: string }>();
  const currentId = Number(id);

  const ordered = [...data].sort((a, b) => a.id - b.id);
  const index = ordered.findIndex((p) => p.id === currentId);
  if (index === -1) return <p>Not found</p>;

  const prevId = ordered[(index - 1 + ordered.length) % ordered.length].id;
  const nextId = ordered[(index + 1) % ordered.length].id;
  const current = ordered[index];

  return (
    <div className="Detail">
      <div className="DetailNav">
        <Link to={`/pokemon/${prevId}`}> Previous</Link>
        <Link to={`/pokemon/${nextId}`}>Next </Link>
      </div>

      <img className="DetailImg" src={current.image_link} alt={current.name} />
      <h2 className="DetailTitle">
        #{current.id} {current.name}
      </h2>
      <div className="DetailAttrs">
        <div className="DetailAttr">Ability: {current.ability}</div>
        <div className="DetailAttr">Attack: {current.attack}</div>
        <div className="DetailAttr">Defense: {current.defense}</div>
      </div>
    </div>
  );
}
