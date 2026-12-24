import { useEffect, useRef } from 'react';
import RustLine from "devicons-react/icons/RustLine";
import CplusplusOriginal from "devicons-react/icons/CplusplusOriginal";
import KotlinOriginal from "devicons-react/icons/KotlinOriginal";
import IllustratorLine from "devicons-react/icons/IllustratorLine";

const skills = [
  { name: 'Rust', Icon: RustLine, color: 'white' },
  { name: 'C++', Icon: CplusplusOriginal, color: '' },
  { name: 'Kotlin', Icon: KotlinOriginal, color: '' },
  { name: 'Illustrator', Icon: IllustratorLine, color: 'orange' },
];

const SkillsFuture = () => {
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
        className="grid w-full max-w-3xl grid-cols-2 gap-2 sm:grid-cols-4"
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

export default SkillsFuture;
