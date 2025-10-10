import Palette from "./components/Palette"
import TileCanvas from "./components/TileCanvas"
import TilesetSelector from "./components/TilesetSelector"
import { TilesetProvider } from "./context/TilesetContext"

const App = () => {
  return (
    <div>
      <TilesetProvider>
        <TilesetSelector/>
        <Palette/>

        <TileCanvas/>
      </TilesetProvider>
    </div>
  )
}

export default App