import { FaJava } from 'react-icons/fa';
import {
  LuBlocks,
  LuBraces,
  LuBug,
  LuCamera,
  LuClapperboard,
  LuCode,
  LuDatabase,
  LuImage,
  LuLayoutGrid,
  LuLayoutTemplate,
  LuList,
  LuNetwork,
  LuPlug,
  LuSmartphone,
} from 'react-icons/lu';
import {
  SiAndroid,
  SiCss,
  SiFigma,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiJetpackcompose,
  SiKotlin,
  SiNpm,
  SiPython,
  SiReact,
  SiReactrouter,
  SiThreedotjs,
  SiVite,
} from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';

export const skillIcons = {
  'JavaScript (ES6+)': { icon: SiJavascript, color: '#F7DF1E' },
  HTML5: { icon: SiHtml5, color: '#E34F26' },
  CSS3: { icon: SiCss, color: '#1572B6' },
  Java: { icon: FaJava, color: '#ED8B00' },
  Python: { icon: SiPython, color: '#3776AB' },
  SQL: { icon: LuDatabase, color: '#3dd6ff' },

  React: { icon: SiReact, color: '#61DAFB' },
  'React Router': { icon: SiReactrouter, color: '#CA4245' },
  Vite: { icon: SiVite, color: '#A855F7' },
  'Three.js': { icon: SiThreedotjs, color: '#ffffff' },

  'Responsive Design': { icon: LuSmartphone, color: '#3dd6ff' },
  'Flexbox & Grid': { icon: LuLayoutGrid, color: '#3dd6ff' },
  'REST API Handling': { icon: LuNetwork, color: '#3dd6ff' },
  'Component-Based Architecture': { icon: LuBlocks, color: '#3dd6ff' },

  Kotlin: { icon: SiKotlin, color: '#7F52FF' },
  'Jetpack Compose': { icon: SiJetpackcompose, color: '#4285F4' },
  'XML Layout Design': { icon: LuLayoutTemplate, color: '#3DDC84' },
  CameraX: { icon: LuCamera, color: '#3DDC84' },
  Retrofit: { icon: LuPlug, color: '#3DDC84' },
  Gson: { icon: LuBraces, color: '#3DDC84' },
  Picasso: { icon: LuImage, color: '#3DDC84' },
  RecyclerView: { icon: LuList, color: '#3DDC84' },

  'Git/GitHub': {
    icon: SiGit,
    color: '#F05032',
    dualIcons: [
      { icon: SiGit, color: '#F05032' },
      { icon: SiGithub, color: '#ffffff' },
    ],
  },
  'VS Code': { icon: VscVscode, color: '#3B9AE8' },
  npm: { icon: SiNpm, color: '#CB3837' },
  Figma: { icon: SiFigma, color: '#F24E1E' },
  'Bug Fixing & Optimization': { icon: LuBug, color: '#ff3b4e' },

  'Kotlin and Android development': { icon: SiAndroid, color: '#3DDC84' },
  'Video Editing': { icon: LuClapperboard, color: '#e11d2e' },
};

export const DEFAULT_SKILL_ICON = { icon: LuCode, color: '#3dd6ff' };
