import axios from "axios";

type ApiResponse = {results: {name: string, url: string}[]};
type SpecificApiResponse = {
    abilities: { ability: { name: string } }[];
    stats: { base_stat: number; stat: { name: string } }[];
};
export type Pokemon = {id: number, name: string, image_link: string, ability: string, attack: number, defense: number};

function GetID(url: string) {
    const formatted = url.endsWith("/") ? url.slice(0, -1) : url;
    const splitted = formatted.split("/");
    const id = splitted[splitted.length - 1];
    return parseInt(id);
}

function GetImageUrl(id: number) {
    return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
}

export async function FetchPokemon() {
    const response = await axios.get<ApiResponse>(
        "https://pokeapi.co/api/v2/pokemon?limit=100&offset=0"
    );

    const to_return = response.data.results.map(async ({name, url}) => {
        const id = GetID(url);
        const { data } = await axios.get<SpecificApiResponse>(url);
        const ability = data.abilities?.[0]?.ability?.name ?? "unknown";
        const attackStat = data.stats.find((s) => s.stat.name === "attack");
        const attack = attackStat ? attackStat.base_stat : 0;
        const defenseStat = data.stats.find((s) => s.stat.name === "defense");
        const defense = defenseStat ? defenseStat.base_stat : 0;

        return { id, name, image_link: GetImageUrl(id), ability, attack, defense};
    } );

    return Promise.all(to_return);
}