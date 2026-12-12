import Menu from "./component/layouts/menu";
import Banner from "./component/Banner";

export default function Home() {
  return (
    <main className="relative">
      <Menu />
      <Banner />
    </main>
  );
}