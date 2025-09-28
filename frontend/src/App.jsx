import { Routes, Route, Link } from "react-router-dom";
import HomePageP from "./pages/HomePageP";
import CreatePage from "./pages/CreatePage";
import NoteDetailPage from "./pages/NoteDetailPage";
import DetailPage from "./pages/DetailPage";
import TransactionPage from "./pages/TransactionPage";
import TransactionListPage from "./pages/TransactionListPage";

import { toast } from "react-hot-toast";


const App = () => {
  return (
   // <div data-theme="forest">
   <div className="relative h-full w-full">
      <div className="absolute inset-0 -z-10 h-full w-full items-center px-5 py-24 [background:radial-gradient(125%_125%_at_50%_10%,#000_60%,#00F9D4_100%)]"></div>

      
   { /*<button onClick={() => toast.success("congrats")} className="text-red-500 p-4 bg-pink-300">Click me</button>
      // Simple navigation to test routes 
      <nav style={{ padding: 16 }}>
        <Link to="/">Home</Link> |{" "}
        <Link to="/create">Create</Link> |{" "}
        <Link to="/note/123">Note 123</Link>
      </nav>*/}

      <Routes>
        <Route path="/" element={<HomePageP />} />
        <Route path="/create" element={<CreatePage />} />
        <Route path="/product/:id" element={<NoteDetailPage />} />
       <Route path="/product/:id/details" element={<DetailPage />} />
       <Route path="/transaction" element={<TransactionPage />} />
       <Route path="/transactions" element={<TransactionListPage />} />
     
      </Routes>
    </div>
    
  );
};

export default App;
