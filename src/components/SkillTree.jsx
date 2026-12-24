import {
  SkillTreeGroup,
  SkillTree,
  SkillProvider,
} from 'beautiful-skill-tree';

const trees = [
  {
    id: 'cloud-infra',
    title: 'Cloud & Infra',
    description:
      'Building and running platforms on AWS and Civo — infrastructure as code, Kubernetes, CI/CD and secrets.',
    children: [
      { id: 'terraform', title: 'Terraform', tooltip: 'Infrastructure as code for cloud platforms.' },
      { id: 'kubernetes', title: 'Kubernetes', tooltip: 'Container orchestration and cluster tooling.' },
      { id: 'argocd', title: 'Argo CD', tooltip: 'GitOps deployments for Kubernetes.' },
      { id: 'vault', title: 'Vault', tooltip: 'Secrets management for platforms and CI.' },
    ],
  },
  {
    id: 'ai-data',
    title: 'AI & Data',
    description: 'AI platform engineering, machine learning tooling and data stores.',
    children: [
      { id: 'python', title: 'Python', tooltip: 'My main language for tooling, services and MCP servers.' },
      { id: 'pytorch', title: 'PyTorch', tooltip: 'Machine learning framework.' },
      { id: 'sagemaker', title: 'SageMaker', tooltip: 'Managed ML platform on AWS.' },
      { id: 'neo4j', title: 'Neo4j', tooltip: 'Graph database for connected data.' },
    ],
  },
  {
    id: 'apps',
    title: 'Apps',
    description: 'Web, mobile and developer tooling.',
    children: [
      { id: 'react', title: 'React', tooltip: 'Web frontends — including this site.' },
      { id: 'swift', title: 'Swift / iOS', tooltip: 'iOS, watchOS and SwiftUI apps.' },
      { id: 'typescript', title: 'TypeScript', tooltip: 'Typed JavaScript for apps and tooling.' },
      { id: 'mcp', title: 'MCP servers', tooltip: 'Connecting agents to my own data and tools.' },
    ],
  },
];

const SkillTreeCust = () => {
  return (
    <div className="mx-auto max-w-4xl space-y-4 px-4">
      <div className="w-full overflow-x-auto">
      <SkillProvider>
        <SkillTreeGroup
          theme={{
            headingFont: 'inherit',
            nodeDesktopFontSize: '14px',
            headingFontSize: '12px',
            headingFontColor: '#FFFFFE',
            nodeDesktopTextNodeWidth: '120px',
            treeBackgroundColor: '',
            nodeAlternativeActiveBackgroundColor: '#6366F1',
            nodeAlternativeFontColor: '#FFFFFF',
            nodeAltenativeActiveFontColor: '#FFFFFF',
          }}
        >
          {() =>
            trees.map((tree) => (
              <div key={tree.id} className="overflow-x-auto">
                <SkillTree
                  treeId={tree.id}
                  title={tree.title}
                  data={[
                    {
                      id: tree.id,
                      title: tree.title,
                      tooltip: { content: tree.description },
                      children: tree.children.map((skill) => ({
                        id: skill.id,
                        title: skill.title,
                        tooltip: { content: skill.tooltip },
                        children: [],
                      })),
                    },
                  ]}
                  description={tree.description}
                />
              </div>
            ))
          }
        </SkillTreeGroup>
      </SkillProvider>
      </div>
    </div>
  );
};

export default SkillTreeCust;
