import { Route, Routes } from "react-router";

import HomePage from "./pages/HomePage";
import CreatePage from "./pages/CreatePage";
import NoteDetailPage from "./pages/NoteDetailPage";

const App = () => {
  return (
    <div className="relative min-h-screen w-full">
      <div className="absolute inset-0 -z-10  [background:radial-gradient(125%_125%_at_50%_10%,#000_60%,#00ff9d40_100%)]"></div>
      {/* <div className="absolute inset-0 -z-10 items-center px-5 py-24[background:radial-gradient(125%_125%_at_50%_10%,#000_60%,#00ff9d40_100%)]"></div> */}
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/create" element={<CreatePage />} />
        <Route path="/note/:id" element={<NoteDetailPage />} />
      </Routes>
    </div>
  );
};
export default App;
