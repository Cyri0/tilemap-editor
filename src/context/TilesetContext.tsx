import { createContext, useEffect, useState, type ReactNode } from "react"
import type { TileType } from "../components/Tile"

type TilesetContextType = {
    jsonData: TilesetType[],
    selectedTileset: TilesetType | undefined,
    changeTileset: (idx: number) => void,

    selectedTile: TileType | undefined,
    selectTile: (tile:TileType)=>void
}

export const TilesetContext = createContext<TilesetContextType>(
    {
        jsonData: [],
        selectedTileset: undefined,
        changeTileset: () => {},

        selectedTile: undefined,
        selectTile: () => {}
    }
)

export type TilesetType = {
    name: string,
    image: string,
    size: { x: number, y: number }
}

export const TilesetProvider = (props: {children: ReactNode}) => {
    const [jsonData, setJsonData] = useState<TilesetType[]>([])
    const [selected, setSelected] = useState<TilesetType>()

    const [selectedTile, setSelectedTile] = useState<TileType>()

    const change = (idx: number) => {
        if(jsonData[idx])
            setSelected(jsonData[idx])
    }

    const selectTile = (newTile: TileType) => {
        console.log(newTile);
        
        setSelectedTile(newTile)
    }

    useEffect(()=>{
        fetch("/tilesets.json")
        .then(res => res.json())
        .then(data => setJsonData(data))
    },[])

    return <TilesetContext.Provider 
    value={{jsonData: jsonData, selectedTileset: selected, changeTileset: change, selectedTile: selectedTile, selectTile: selectTile}}>
    {props.children}
    </TilesetContext.Provider>
}