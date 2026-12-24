import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import useMeasure from "react-use-measure";

// Import AI-generated images or other assets
import ArtficialIntelligence from "../assets/artificial_intelligence.jpeg";
import Coding from "../assets/coding.jpeg"
import CloudComputing from "../assets/cloud_computing.jpeg"
import AppleWatch from "../assets/apple_watch.jpeg"
import AppDevelopment from "../assets/app_development.jpeg"
import SteamDeck from "../assets/steamdeck.jpeg"
import YouTube from "../assets/youtube.jpeg"
import DataScience from "../assets/data_science.jpeg"
import Hacker from "../assets/hacker.jpeg"
import Blockchain from "../assets/blockchain.jpeg"


const CARD_WIDTH = 350;
const CARD_HEIGHT = 350;
const MARGIN = 20;
const CARD_SIZE = CARD_WIDTH + MARGIN;
const AUTOPLAY_MS = 3500;

const CardCarousel = () => {
  const [containerRef, { width }] = useMeasure();
  const sectionRef = useRef(null);

  const N = items.length;
  // Three copies of the items so a seamless wrap is always one step away.
  const loopItems = [...items, ...items, ...items];

  const [index, setIndex] = useState(N);
  const [snap, setSnap] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [hovered, setHovered] = useState(false);
  const swipeStart = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  // When we walk past either end of the middle copy, jump (no animation)
  // to the equivalent position in the copy beside it — visually identical.
  useEffect(() => {
    if (index >= 2 * N || index < N) {
      setSnap(true);
      setIndex((i) => (i >= 2 * N ? i - N : i + N));
    }
  }, [index, N]);

  useEffect(() => {
    if (!snap) return;
    const id = requestAnimationFrame(() => setSnap(false));
    return () => cancelAnimationFrame(id);
  }, [snap, index]);

  const shiftLeft = () => setIndex((i) => i - 1);
  const shiftRight = () => setIndex((i) => i + 1);

  // Auto-play while visible and not hovered/touched; respects reduced motion.
  useEffect(() => {
    if (!isVisible || hovered) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setIndex((i) => i + 1), AUTOPLAY_MS);
    return () => clearInterval(id);
  }, [isVisible, hovered, index]);

  const onPointerDown = (e) => {
    swipeStart.current = e.clientX;
  };
  const onPointerUp = (e) => {
    if (swipeStart.current === null) return;
    const dx = e.clientX - swipeStart.current;
    swipeStart.current = null;
    if (Math.abs(dx) > 50) {
      if (dx < 0) shiftRight();
      else shiftLeft();
    }
  };

  const centerOffset = width ? (width - CARD_WIDTH) / 2 : 0;
  const x = centerOffset - index * CARD_SIZE;

  return (
    <section
      ref={sectionRef}
      className="bg-slate-800 py-4"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <motion.div
        className="relative overflow-hidden p-4"
        initial={{ opacity: 0, y: 50 }}
        animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0 }}
        transition={{ duration: 1 }}
      >
        <div className="mx-auto max-w-6xl">
          <p className="mb-4 pb-2 text-center text-5xl font-semibold text-white md:flex-row md:gap-4">
            I have worked on Everything. <span className="font-semibold text-indigo-500">Yes, even that.</span>
          </p>
          <div
            ref={containerRef}
            className="touch-pan-y select-none overflow-hidden"
            onPointerDown={onPointerDown}
            onPointerUp={onPointerUp}
          >
            <motion.div
              animate={{ x }}
              transition={
                snap
                  ? { duration: 0 }
                  : { duration: 0.5, ease: [0.22, 1, 0.36, 1] }
              }
              className="flex"
            >
              {loopItems.map((item, i) => (
                <Card
                  key={`${item.id}-${i}`}
                  {...item}
                  index={i % N}
                />
              ))}
            </motion.div>
          </div>
        </div>

        {/* BUTTONS */}
        <motion.button
          aria-label="Previous card"
          className="absolute left-0 top-[60%] z-30 rounded-r-xl bg-slate-100/30 p-3 pl-2 text-4xl text-white backdrop-blur-sm transition-[padding] hover:pl-3"
          onClick={shiftLeft}
        >
          <FiChevronLeft />
        </motion.button>
        <motion.button
          aria-label="Next card"
          className="absolute right-0 top-[60%] z-30 rounded-l-xl bg-slate-100/30 p-3 pr-2 text-4xl text-white backdrop-blur-sm transition-[padding] hover:pr-3"
          onClick={shiftRight}
        >
          <FiChevronRight />
        </motion.button>
      </motion.div>
    </section>
  );
};

const Card = ({ image, category, title, description, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ delay: Math.min(index, 3) * 0.08, duration: 0.4 }}
      className="relative shrink-0 cursor-pointer rounded-2xl bg-white shadow-md transition-all hover:scale-[1.015] hover:shadow-xl"
      style={{
        width: CARD_WIDTH,
        height: CARD_HEIGHT,
        marginRight: MARGIN,
        backgroundImage: `url(${image})`,
        backgroundPosition: "center",
        backgroundSize: "cover",
      }}
    >
      <div className="absolute inset-0 z-20 rounded-2xl bg-gradient-to-b from-black/90 via-black/60 to-black/0 p-6 text-white transition-[backdrop-filter] hover:backdrop-blur-sm">
        <span className="text-xs font-semibold uppercase text-violet-300">
          {category}
        </span>
        <p className="my-2 text-3xl font-bold">{title}</p>
        <p className="text-lg text-slate-300">{description}</p>
      </div>
    </motion.div>
  );
};

export default CardCarousel;

// Use imported images in items
const items = [
  {
    id: 1,
    image: ArtficialIntelligence, // Use imported image
    category: "Amazon Web Services",
    title: "Data Science Platforms",
    description: "I have built scalable Data Science Platforms in AWS SageMaker supporting over 250 internal projects.",
  },
  {
    id: 2,
    image: AppDevelopment, // Use the same or another imported image
    category: "Swift | React js/Native",
    title: "Web/Mobile App Development",
    description: "Built Web and Mobile Applications focusing on the customer experience, just like this page.",
  },
  {
    id: 3,
    image: AppleWatch, // Use the same or another imported image
    category: "watchOS",
    title: "Wearables",
    description: "Building Apple Watch Apps in Swift to automate and improve my life.",
  },
  {
    id: 4,
    image: CloudComputing, // Use the same or another imported image
    category: "Amazon Web Services",
    title: "Infrastructure as Code",
    description: "8 years of AWS experience writing and deploying infrastructure to end-users, using AWS CloudFormation and Terraform.",
  },
  {
    id: 5,
    image: YouTube, // Use the same or another imported image
    category: "Photoshop | PremierePro",
    title: "YouTube",
    description: "Creating videos for my small but loyal audience. Each video and thumbnail is carefully created and edited showcasing my passion.",
  },
  {
    id: 6,
    image: DataScience, // Use the same or another imported image
    category: "Python | SageMaker | neo4j" ,
    title: "Data Science",
    description: "Ran and supported countless data science projects on Platform. I also have an MSc in Artificial Intelligence and Data Science which I undertook whilst working full-time.",
  },
  {
    id: 7,
    image: SteamDeck, // Use the same or another imported image
    category: "SteamOS",
    title: "Steam Deck Tinkering",
    description: "I love playing around with my console, installing software and customising it to be the perfect console for me.",
  },
  {
    id: 8,
    image: Coding, // Use the same or another imported image
    category: "Python | Java | JavaScript | Bash",
    title: "Software Engineering",
    description: "Over 8 years of experience coding in a variety of languages. I have also created and ran Python courses for internal employees at my previous organisation.",
  },
  {
    id: 9,
    image: ArtficialIntelligence,
    category: "MCP | Python | LLM tooling",
    title: "Agentic AI",
    description: "Building MCP servers and multi-agent workflows that connect LLMs to real tools — small single-purpose tools, read-only defaults and preview-then-confirm writes.",
  },
  {
    id: 10,
    image: CloudComputing,
    category: "Kubernetes | Argo CD | Civo",
    title: "Cloud Native Platforms",
    description: "Running Kubernetes clusters with GitOps, Vault-managed secrets and Terraform — across AWS and Civo.",
  },
  {
    id: 11,
    image: Coding,
    category: "CI/CD | GitLab CI | GitHub Actions",
    title: "Release Engineering",
    description: "Shared CI templates that version themselves from commits, cut releases and announce them; iOS builds that archive and upload to TestFlight.",
  },
  {
    id: 12,
    image: Hacker,
    category: "Go | Postgres | Docker",
    title: "Backend Services",
    description: "Writing small, fast services and CLI tooling in Go when Python isn't the right tool for the job.",
  },
  {
    id: 13,
    image: AppDevelopment,
    category: "Swift | React | Vite",
    title: "Personal Apps",
    description: "Scratch, Chains, Sonic Companion and more — apps for golf practice, habits and my Mac, built because I wanted them to exist.",
  },
  {
    id: 14,
    image: DataScience,
    category: "Neo4j | Postgres | Python",
    title: "Knowledge Graphs",
    description: "Modelling real-world relationships in Neo4j and building pipelines that turn messy data into something useful.",
  },
  {
    id: 15,
    image: Hacker,
    category: "GitHub | Python | Swift",
    title: "Open Source",
    description: "A family of MCP servers on GitHub — golf, Fantasy Premier League, training, banking — with tests, docs and safe defaults.",
  },
  {
    id: 16,
    image: Blockchain,
    category: "Web3 | Always learning",
    title: "Tinkering & Curious",
    description: "From blockchain experiments to Steam Deck mods — I like poking at whatever is new until it clicks.",
  },
];
