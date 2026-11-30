import LogoLoopCore from './LogoLoopCore.tsx';
import {
  SiArduino,
  SiAstral,
  SiDocker,
  SiGithub,
  SiJavascript,
  SiLinux,
  SiPython,
} from 'react-icons/si';
import { FaGolang } from 'react-icons/fa6';

const technologies = [
  { node: <SiDocker />, title: 'Docker', href: 'https://www.docker.com/', hoverColor: '#1E63EC' },
  { node: <SiPython />, title: 'Python', href: 'https://python.org' },
  { node: <SiAstral />, title: 'Astral UV', href: 'https://docs.astral.sh/uv/' },
  { node: <FaGolang />, title: 'Golang', href: 'https://go.dev/', hoverColor: '#00AED8' },
  { node: <SiGithub />, title: 'GitHub', href: 'https://github.com/' },
  { node: <SiLinux />, title: 'Linux', href: 'https://www.linuxfoundation.org/' },
  { node: <SiArduino />, title: 'Arduino', href: 'https://www.arduino.cc/', hoverColor: '#008890' },
  { node: <SiJavascript />, title: 'JavaScript', href: 'https://en.wikipedia.org/wiki/JavaScript', hoverColor: '#F7DF1D' },
];

function LogoLoop() {
  return (
    <LogoLoopCore
      logos={technologies}
      speed={100}
      direction="left"
      logoHeight={32}
      gap={40}
      layout="line"
      focus={0.5}
      labels="inline"
      muted={0.15}
      ariaLabel="Langages et outils de Col91D"
      className="page-two__carousel"
    />
  );
}

export default LogoLoop;
