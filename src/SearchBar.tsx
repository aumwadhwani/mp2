import React from "react";

type Props = {value: string, onChange: (value: string) => void}

export default function SearchBar({value, onChange}: Props) {
    return (
        <div className="SearchBar"> 
            <input className="SearchInput" type="text" value={value} onChange={(a) => onChange(a.target.value)}   />
        </div>
    )
        
}