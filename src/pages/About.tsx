import React from 'react';
import { Link } from 'react-router-dom';
import { SkillIcon } from '../components/SkillIcon';
import { Code, Terminal, Cpu, Database, Layers, PenTool, Gamepad as GamepadIcon, Brain as BrainIcon, Dices as DiceIcon, GitBranch as GitBranchIcon } from 'lucide-react';
import profileAboutNew from '../assets/images/profile-about-new.webp';
import unityLogo from '../assets/images/skills/unity-logo.png';
import unrealLogo from '../assets/images/skills/unreal-logo.png';
import cppLogo from '../assets/images/skills/cpp-logo.png';
import csharpLogo from '../assets/images/skills/csharp-logo.png';
import githubLogo from '../assets/images/skills/github-logo.png';
import perforceLogo from '../assets/images/skills/perforce-logo.png';

export const About: React.FC = () => {
  return (
    <div className="py-20 container mx-auto px-4">
      {/* Header */}
      <div className="max-w-6xl mx-auto mb-16">
        <h1 className="text-4xl md:text-5xl font-bold font-heading mb-12 uppercase text-dark-brown dark:text-soft-white text-center">About Me</h1>
        
        <div className="flex flex-col md:flex-row gap-12 items-start">
          {/* Text Content */}
          <div className="md:w-2/3 space-y-6 text-lg opacity-90 leading-relaxed">
            <p className="font-bold text-xl">Hi! I’m Birkan Ates, a game programmer and Futuregames graduate.</p>
            
            <p>
              I work on <strong>gameplay systems</strong>, especially AI behaviours, procedural content generation and gameplay tools. I like building systems that designers can tune and extend without needing a programmer.
            </p>

            <div>
              <h3 className="text-xl font-bold uppercase mb-2 text-forest-green dark:text-moonlight-blue">What I work with</h3>
              <p className="mb-2">
                I mainly work in <strong>Unreal Engine with C++</strong>, where I build:
              </p>
              <ul className="list-disc list-inside space-y-1 ml-2">
                <li><strong>AI behaviour systems</strong> (StateTree, state machines, decision logic)</li>
                <li><strong>Pathfinding and navigation</strong> solutions</li>
                <li><strong>Procedural generation</strong> tools and systems</li>
                <li><strong>Core gameplay mechanics</strong> and supporting tools</li>
              </ul>
              <p className="mt-2">
                I enjoy working <strong>close to the engine layer</strong>, designing systems that are <strong>easy to extend, debug, and iterate on</strong> throughout development.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold uppercase mb-2 text-forest-green dark:text-moonlight-blue">How I approach programming</h3>
              <p>
                I like breaking big gameplay problems into <strong>small, clear systems</strong>, whether that's AI decision-making, procedural environments or tools, and keeping that code <strong>readable</strong> as the project grows.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold uppercase mb-2 text-forest-green dark:text-moonlight-blue">Background & flexibility</h3>
              <p>
                I’ve been coding in <strong>C# since 2018</strong>, and later challenged myself by transitioning into <strong>Unreal Engine and C++ at Futuregames</strong>. This shift gave me a strong understanding of Unreal’s architecture and modern gameplay programming practices.
              </p>
              <p className="mt-2">
                Alongside Unreal, I also have experience working in <strong>Unity (C#)</strong> for rapid prototyping and smaller projects, giving me <strong>flexibility across engines</strong> and workflows.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold uppercase mb-2 text-forest-green dark:text-moonlight-blue">Looking ahead</h3>
              <p>
                I’m taking on <strong>freelance work</strong> and happy to help studios and indie teams with <strong>AI, gameplay or tools programming</strong> in Unreal and C++. Whether you need a new system built, an existing one fixed or an extra programmer for a milestone, <Link to="/contact" className="font-bold underline underline-offset-4 decoration-2 hover:text-muted-gold dark:hover:text-desaturated-purple">get in touch</Link>.
              </p>
            </div>
          </div>

          {/* Image */}
          <div className="md:w-1/3 flex justify-center md:justify-end">
            <div className="w-full max-w-sm rounded-lg border-4 border-dark-brown dark:border-soft-white overflow-hidden shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-300">
              <img src={profileAboutNew} alt="Birkan Ates" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </div>

      {/* Skills Section */}
      <div className="mb-20">
        <h2 className="text-3xl font-bold font-heading mb-10 text-center uppercase text-forest-green dark:text-desaturated-purple">Skills</h2>
        
        <div className="flex flex-wrap justify-center gap-8 mb-6">
          <SkillIcon name="Unity" imageSrc={unityLogo} />
          <SkillIcon name="Unreal Engine" imageSrc={unrealLogo} />
          <SkillIcon name="C++" imageSrc={cppLogo} />
          <SkillIcon name="C#" imageSrc={csharpLogo} />
          <SkillIcon name="GitHub" imageSrc={githubLogo} />
          <SkillIcon name="Perforce" imageSrc={perforceLogo} />
        </div>
      </div>

      {/* Focus Section */}
      <div className="bg-parchment/50 dark:bg-midnight-blue/50 border-4 border-dark-brown dark:border-soft-white p-8 md:p-12 rounded-sm max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold font-heading mb-10 text-center uppercase text-dark-brown dark:text-soft-white">What I Focus On</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="flex gap-4">
            <div className="p-3 bg-dark-brown dark:bg-soft-white text-parchment dark:text-midnight-blue h-fit rounded-sm">
              <GamepadIcon size={24} />
            </div>
            <div>
              <h3 className="text-xl font-bold uppercase mb-2">Gameplay Systems</h3>
              <p className="opacity-80">Designing and implementing core gameplay loops, character mechanics, and interaction systems that feel responsive and satisfying.</p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="p-3 bg-dark-brown dark:bg-soft-white text-parchment dark:text-midnight-blue h-fit rounded-sm">
              <BrainIcon size={24} />
            </div>
            <div>
              <h3 className="text-xl font-bold uppercase mb-2">AI Systems</h3>
              <p className="opacity-80">NPC and enemy behaviour built with StateTree, GOAP and state machines.</p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="p-3 bg-dark-brown dark:bg-soft-white text-parchment dark:text-midnight-blue h-fit rounded-sm">
              <DiceIcon size={24} />
            </div>
            <div>
              <h3 className="text-xl font-bold uppercase mb-2">Procedural Content Generation</h3>
              <p className="opacity-80">Developing algorithms for generating levels, items, and events to ensure replayability and variety.</p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="p-3 bg-dark-brown dark:bg-soft-white text-parchment dark:text-midnight-blue h-fit rounded-sm">
              <PenTool size={24} />
            </div>
            <div>
              <h3 className="text-xl font-bold uppercase mb-2">Tools Programming</h3>
              <p className="opacity-80">Custom editors and workflow tools that let designers iterate without waiting on a programmer.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};