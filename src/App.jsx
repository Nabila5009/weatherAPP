import ChatWindow from "./components/ChatWindow";
import "./index.css";

function App() {
  return (
    <div className="h-screen w-screen bg-cover bg-center"
         style={{ backgroundImage: "url('/weather-bg.jpg')" }}>
      <div className="h-full w-full flex items-center justify-center bg-black/40">
        <ChatWindow />
      </div>
    </div>
  );
}

export default App;
