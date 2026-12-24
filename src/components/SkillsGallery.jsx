import { useEffect, useRef } from 'react';
import PythonOriginal from "devicons-react/icons/PythonOriginal";
import GoOriginal from "devicons-react/icons/GoOriginal";
import TypescriptOriginal from "devicons-react/icons/TypescriptOriginal";
import JavascriptOriginal from "devicons-react/icons/JavascriptOriginal";
import BashOriginal from "devicons-react/icons/BashOriginal";
import ReactOriginal from "devicons-react/icons/ReactOriginal";
import SwiftOriginal from "devicons-react/icons/SwiftOriginal";
import TerraformOriginal from "devicons-react/icons/TerraformOriginal";
import KubernetesOriginal from "devicons-react/icons/KubernetesOriginal";
import AmazonwebservicesPlainWordmark from "devicons-react/icons/AmazonwebservicesPlainWordmark";
import DockerOriginal from "devicons-react/icons/DockerOriginal";
import ArgocdOriginal from "devicons-react/icons/ArgocdOriginal";
import VaultOriginal from "devicons-react/icons/VaultOriginal";
import GitlabOriginal from "devicons-react/icons/GitlabOriginal";
import GithubactionsOriginal from "devicons-react/icons/GithubactionsOriginal";
import PostgresqlOriginal from "devicons-react/icons/PostgresqlOriginal";
import Neo4jOriginal from "devicons-react/icons/Neo4jOriginal";
import PytorchOriginal from "devicons-react/icons/PytorchOriginal";
import TensorflowOriginal from "devicons-react/icons/TensorflowOriginal";
import ScikitlearnOriginal from "devicons-react/icons/ScikitlearnOriginal";
import TailwindcssOriginal from "devicons-react/icons/TailwindcssOriginal";
import ViteOriginal from "devicons-react/icons/ViteOriginal";
import LinuxOriginal from "devicons-react/icons/LinuxOriginal";
import GitOriginal from "devicons-react/icons/GitOriginal";

const skills = [
  { name: 'Python', Icon: PythonOriginal, color: '' },
  { name: 'Go', Icon: GoOriginal, color: '' },
  { name: 'TypeScript', Icon: TypescriptOriginal, color: '' },
  { name: 'JavaScript', Icon: JavascriptOriginal, color: '' },
  { name: 'Bash', Icon: BashOriginal, color: 'white' },
  { name: 'React', Icon: ReactOriginal, color: '' },
  { name: 'Swift / iOS', Icon: SwiftOriginal, color: '' },
  { name: 'Terraform', Icon: TerraformOriginal, color: '' },
  { name: 'Kubernetes', Icon: KubernetesOriginal, color: '' },
  { name: 'AWS', Icon: AmazonwebservicesPlainWordmark, color: 'white' },
  { name: 'Docker', Icon: DockerOriginal, color: '' },
  { name: 'Argo CD', Icon: ArgocdOriginal, color: '' },
  { name: 'Vault', Icon: VaultOriginal, color: '' },
  { name: 'GitLab', Icon: GitlabOriginal, color: '' },
  { name: 'GitHub Actions', Icon: GithubactionsOriginal, color: '' },
  { name: 'PostgreSQL', Icon: PostgresqlOriginal, color: '' },
  { name: 'Neo4j', Icon: Neo4jOriginal, color: '' },
  { name: 'PyTorch', Icon: PytorchOriginal, color: '' },
  { name: 'TensorFlow', Icon: TensorflowOriginal, color: '' },
  { name: 'Scikit-learn', Icon: ScikitlearnOriginal, color: '' },
  { name: 'Tailwind', Icon: TailwindcssOriginal, color: '' },
  { name: 'Vite', Icon: ViteOriginal, color: '' },
  { name: 'Linux', Icon: LinuxOriginal, color: 'white' },
  { name: 'Git', Icon: GitOriginal, color: '' },
];

const SkillsGallery = () => {
  const containerRef = useRef();

  useEffect(() => {
    const elements = containerRef.current.querySelectorAll('.skill-item');
    const firstElement = elements[0];

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting) {
          // Add animation classes with delays for all items
          elements.forEach((el, index) => {
            el.style.transitionDelay = `${index * 50}ms`; // Delay increases for each item
            el.classList.add('opacity-100', 'translate-y-0');
            el.classList.remove('opacity-0', 'translate-y-5');
          });
          observer.disconnect(); // Stop observing after triggering
        }
      },
      { threshold: 0.1 } // Trigger when 10% of the first element is visible
    );

    if (firstElement) observer.observe(firstElement);

    return () => observer.disconnect(); // Cleanup observer on unmount
  }, []);

  return (
    <div className="flex items-center justify-center px-4">
      <div
        ref={containerRef}
        className="grid w-full max-w-5xl grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6"
      >
        {skills.map((skill, index) => (
          <div
            key={index}
            className="skill-item flex transform flex-col items-center rounded-lg p-4 opacity-0 shadow-lg transition duration-[1500ms] ease-in translate-y-5"
          >
            <skill.Icon
              className="mb-4 text-5xl"
              size="50"
              {...(skill.color && { color: skill.color })}
            />
            <p className="text-center text-base font-semibold text-gray-50">
              {skill.name}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SkillsGallery;
