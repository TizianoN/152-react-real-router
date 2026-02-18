import { Outlet } from "react-router-dom";
import Header from "../components/Header";

export default function DefaultLayout() {
  return (
    <>
      <Header />

      <main>
        <div className="mt-3 container">
          <Outlet />
        </div>
      </main>
    </>
  );
}
