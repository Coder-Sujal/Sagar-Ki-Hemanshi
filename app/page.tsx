import Hero from "./components/Hero";
import LoadingScreen from "./components/LoadingScreen";

export default function Home() {
  return (
    <main className="flex-1">
      <LoadingScreen />
      <Hero />
    </main>
  );
}
