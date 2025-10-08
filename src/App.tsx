import React, { useEffect, useState } from "react";
import './App.css';
import PokemonList from "./PokeList";
import { FetchPokemon, Pokemon } from "./Pokeapi";
import SearchBar from "./SearchBar";
import SortAttack, { SortOrder, SortAttribute } from "./SortAttack";
import Navbar from "./Navbar";
import { Routes, Route } from "react-router-dom";
import Gallery from "./Gallery";
import Detail from "./Detail";




function filterByName(items: Pokemon[], q: string): Pokemon[] {
  const s = q.trim().toLowerCase();
  if (s === "") return items;
  return items.filter((p) => p.name.toLowerCase().startsWith(s));
}




function App() {
  const [data, setData] = useState<Pokemon[]>([]);
  const [query, setQuery] = useState("");
  const [sortOrder, setSortOrder] = useState<SortOrder>("ascending");
  const [sortAttribute, setSortAttribute] = useState<SortAttribute>("attack");

  useEffect(() => {
    async function load() {
      const result = await FetchPokemon();
      setData(result);
    }
    load();
  }, []);


  const filtered = filterByName(data, query);
  const sorted = [...filtered].sort((a, b) => {
    const lhs = sortAttribute === "attack" ? a.attack : a.defense;
    const rhs = sortAttribute === "attack" ? b.attack : b.defense;
    return sortOrder === "ascending" ? lhs - rhs : rhs - lhs;
  });


  return (
    <>
      <div className="App">
        <Navbar />
        <h1>Top 100 Pokemon</h1>

        <Routes>
          <Route path="/" element={
            <>
            <SearchBar value={query} onChange={setQuery} />
            <SortAttack order={sortOrder} attribute={sortAttribute} onChangeOrder={setSortOrder} onChangeAttribute={setSortAttribute} />
            <PokemonList data={sorted} />
            </>} />

          <Route path="/gallery" element={<Gallery data={data} />} />
          <Route path="/pokemon/:id" element={<Detail data={data} />} />
        </Routes>
        
      </div>
    </>
  );
}

export default App;
