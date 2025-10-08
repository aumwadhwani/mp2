import React from "react";

export type SortOrder = "ascending" | "descending";
export type SortAttribute = "attack" | "defense"

type Props = {order: SortOrder, attribute: SortAttribute, onChangeOrder: (order: SortOrder) => void, onChangeAttribute: (order: SortAttribute) => void};

export default function SortAttack({order, attribute, onChangeOrder, onChangeAttribute} : Props) {
    return (
    <div className="order">
        <label>
            Stat:{" "}
            <select
                value={attribute}
                onChange={(a) => onChangeAttribute(a.target.value as SortAttribute)}
            >
                <option value="attack">Attack</option>
                <option value="defense">Defense</option>
            </select>
            </label>

            <label>
            Order:{" "}
            <select
                value={order}
                onChange={(a) => onChangeOrder(a.target.value as SortOrder)}
            >
                <option value="ascending">Ascending</option>
                <option value="descending">Descending</option>
            </select>
            </label>
    </div>
    );
}