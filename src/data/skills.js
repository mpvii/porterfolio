import PythonOriginal from "devicons-react/icons/PythonOriginal";
import GoOriginal from "devicons-react/icons/GoOriginal";
import TypescriptOriginal from "devicons-react/icons/TypescriptOriginal";
import JavascriptOriginal from "devicons-react/icons/JavascriptOriginal";
import BashOriginal from "devicons-react/icons/BashOriginal";
import AmazonwebservicesPlainWordmark from "devicons-react/icons/AmazonwebservicesPlainWordmark";
import TerraformOriginal from "devicons-react/icons/TerraformOriginal";
import KubernetesOriginal from "devicons-react/icons/KubernetesOriginal";
import DockerOriginal from "devicons-react/icons/DockerOriginal";
import ArgocdOriginal from "devicons-react/icons/ArgocdOriginal";
import VaultOriginal from "devicons-react/icons/VaultOriginal";
import GitlabOriginal from "devicons-react/icons/GitlabOriginal";
import GithubactionsOriginal from "devicons-react/icons/GithubactionsOriginal";
import PytorchOriginal from "devicons-react/icons/PytorchOriginal";
import TensorflowOriginal from "devicons-react/icons/TensorflowOriginal";
import ScikitlearnOriginal from "devicons-react/icons/ScikitlearnOriginal";
import PostgresqlOriginal from "devicons-react/icons/PostgresqlOriginal";
import Neo4jOriginal from "devicons-react/icons/Neo4jOriginal";
import ReactOriginal from "devicons-react/icons/ReactOriginal";
import SwiftOriginal from "devicons-react/icons/SwiftOriginal";
import ThreejsOriginal from "devicons-react/icons/ThreejsOriginal";
import TailwindcssOriginal from "devicons-react/icons/TailwindcssOriginal";
import ViteOriginal from "devicons-react/icons/ViteOriginal";
import LinuxOriginal from "devicons-react/icons/LinuxOriginal";
import GitOriginal from "devicons-react/icons/GitOriginal";
import RustLine from "devicons-react/icons/RustLine";
import CplusplusOriginal from "devicons-react/icons/CplusplusOriginal";
import KotlinOriginal from "devicons-react/icons/KotlinOriginal";
import IllustratorLine from "devicons-react/icons/IllustratorLine";

export const SKILL_GROUPS = [
  {
    title: "Languages",
    blurb: "The languages I write day to day.",
    skills: [
      { name: "Python", Icon: PythonOriginal },
      { name: "Go", Icon: GoOriginal },
      { name: "TypeScript", Icon: TypescriptOriginal },
      { name: "JavaScript", Icon: JavascriptOriginal },
      { name: "Bash", Icon: BashOriginal, color: "white" },
    ],
  },
  {
    title: "Cloud & Infra",
    blurb: "Platforms, infrastructure as code and delivery.",
    skills: [
      { name: "AWS", Icon: AmazonwebservicesPlainWordmark, color: "white" },
      { name: "Terraform", Icon: TerraformOriginal },
      { name: "Kubernetes", Icon: KubernetesOriginal },
      { name: "Docker", Icon: DockerOriginal },
      { name: "Argo CD", Icon: ArgocdOriginal },
      { name: "Vault", Icon: VaultOriginal },
      { name: "GitLab", Icon: GitlabOriginal },
      { name: "GitHub Actions", Icon: GithubactionsOriginal },
    ],
  },
  {
    title: "AI & Data",
    blurb: "Platform engineering, ML tooling and data stores.",
    skills: [
      { name: "PyTorch", Icon: PytorchOriginal },
      { name: "TensorFlow", Icon: TensorflowOriginal },
      { name: "Scikit-learn", Icon: ScikitlearnOriginal },
      { name: "PostgreSQL", Icon: PostgresqlOriginal },
      { name: "Neo4j", Icon: Neo4jOriginal },
    ],
  },
  {
    title: "Apps & Tooling",
    blurb: "The frontend, mobile and daily tools.",
    skills: [
      { name: "React", Icon: ReactOriginal },
      { name: "Swift / iOS", Icon: SwiftOriginal },
      { name: "Three.js", Icon: ThreejsOriginal },
      { name: "Tailwind", Icon: TailwindcssOriginal },
      { name: "Vite", Icon: ViteOriginal },
      { name: "Linux", Icon: LinuxOriginal, color: "white" },
      { name: "Git", Icon: GitOriginal },
    ],
  },
];

export const NEXT_SKILLS = [
  { name: "Rust", Icon: RustLine, color: "white" },
  { name: "C++", Icon: CplusplusOriginal },
  { name: "Kotlin", Icon: KotlinOriginal },
  { name: "Illustrator", Icon: IllustratorLine, color: "orange" },
];
