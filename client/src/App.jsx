import './App.css'
import ClerkProviderWithRoute from "./auth/ClerkProviderWithRoute"
import { Routes, Route } from "react-router-dom"
import Authentication from "./auth/Authentication"
import {Layout} from "./layout/Layout"
import {HistoryPanel} from "./history/HistoryPanel"
import {ChallengeGenerator} from "./challenge/ChallengeGenerator"
import "./App.css"

function App() {


  return (
    <ClerkProviderWithRoute>
      <Routes>

        <Route path="/sign-in/*" element={<Authentication/>}/>
        <Route path="/sign-up" element={<Authentication/>}/>
        <Route element={<Layout/>}>
          <Route path="/" element={<ChallengeGenerator/>}/>
          <Route path="/history" element={<HistoryPanel/>}/>
        </Route>
        
        
      </Routes>
    </ClerkProviderWithRoute>
  )
}

export default App
