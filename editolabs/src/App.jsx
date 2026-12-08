import Navbar from './components/Navbar'
import Footer from './components/Footer'
import { Chatbot, WhatsAppButton } from './components/FloatingActions'
import { Hero, Expertise, Why, Services, Work, Process, About, Contact } from './components/Sections'
export default function App() {
  return (<>
    <Navbar />
    <main><Hero /><Expertise /><Why /><Services /><Work /><Process /><About /><Contact /></main>
    <Footer /><WhatsAppButton /><Chatbot />
  </>)
}
