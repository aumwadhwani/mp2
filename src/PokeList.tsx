import React from "react";
import type { Pokemon } from "./Pokeapi";
import { Link } from "react-router-dom";

type Props = {data: Pokemon[]};

export default function PokemonList({data} : Props) {
    const orderIds = data.map((p) => p.id);
    return (
        <ul className="SearchList">
      {data.map((p) => (
        <li className="SearchListItem" key={p.id}>
        <Link to={`/pokemon/${p.id}`} state={{ order: orderIds }} style={{ textDecoration: "none", color: "inherit" }}>
          <img className="SearchImg" src={p.image_link} alt={p.name} />
          <div className="SearchId">#{p.id}</div>
          <div className="SearchName">{p.name}</div>
          <div className="SearchAbility">Ability: {p.ability}</div>
          <div className="SearchAttack">Attack: {p.attack}</div>
          <div className="SearchDefense">Defense: {p.defense}</div>
        </Link>
        </li>
      ))}
    </ul>
    )
}