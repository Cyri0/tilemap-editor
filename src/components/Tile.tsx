import { useContext, useState } from "react"
import { TilesetContext } from "../context/TilesetContext"

export type TileType = {
    image: string,
    x: number,
    y: number,
    tilesPerRow: number
}

const Tile = (props: {tile?:TileType}) => {
  const { selectedTile } = useContext(TilesetContext)
  const [tile, setTile] = useState<TileType | undefined>(props.tile)

  const changeTile = () => {
    
    if(selectedTile)
    {   
        console.log(selectedTile)
        setTile(selectedTile)
    }
  }

  return (
    <>
        {tile ? 
        <div 
            onClick={changeTile}
            style={{

                backgroundImage: `url(${tile.image})`,
                backgroundSize: tile.tilesPerRow * 100 + "%",
                backgroundPositionX: (tile.x * -100) + "%",
                backgroundPositionY: (tile.y * -100) + "%",
            }
            }
        ></div> :
            
        <div onClick={changeTile}></div>
        }
    </>
  )
}

export default Tile