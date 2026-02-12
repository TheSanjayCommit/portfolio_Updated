import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Achievements from "@/components/Achievements";
import Contact from "@/components/Contact";

export default function Home() {
    return (
        <main className="flex min-h-screen flex-col bg-white dark:bg-white dark:bg-black">
            <Hero />
            <About />
            <Experience />
            <Projects />
            <Achievements />
            <Contact />
        </main>
    );
}
