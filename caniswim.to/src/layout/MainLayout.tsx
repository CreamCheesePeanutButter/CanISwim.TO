import { Outlet } from "react-router-dom";
import { NavBar } from "../components/NavBar";
import { Footer } from "../components/Footer";
import { Header } from "../components/Header";


export function MainLayout() {
  const searchTerm = "";

  return (
    <div className="h-screen flex overflow-hidden">
      {/* Sidebar - stays in place */}
      <NavBar />

      {/* Main page - scrolls independently */}
      <div className="flex-1 min-w-0 bg-bg overflow-y-auto">
        {/* Header */}
        <Header/>

        {/* Page content */}
        <main className="content">
          <Outlet context={{ searchTerm }} />
        </main>
      <Footer/>
        
      </div>
    </div>
  );
}
