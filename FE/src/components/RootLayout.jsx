import { Outlet } from "react-router-dom";

const RootLayout = () => {
  return (
    <>
      <main className="flex flex-col h-screen w-full overflow-hidden">
        <div>NavBar</div>

        <main className="w-full h-full bg-gray-100 overflow-y-auto">
          <Outlet />
        </main>
      </main>
    </>
  );
};

export default RootLayout;
