import {
  HiOutlineBolt,
  HiOutlineCalendarDays,
  HiOutlineCodeBracket,
  HiOutlineCpuChip,
  HiOutlineDocumentText,
  HiOutlineFilm,
  HiOutlinePaintBrush,
  HiOutlineSparkles,
  HiOutlineSun,
  HiOutlineSwatch,
  HiOutlineTableCells,
  HiOutlineTruck,
  HiOutlineWrench,
  HiOutlineWrenchScrewdriver,
} from 'react-icons/hi2';

const ICON_MAP = {
  sparkles: HiOutlineSparkles,
  truck: HiOutlineTruck,
  leaf: HiOutlineSun,
  calendar: HiOutlineCalendarDays,
  wrench: HiOutlineWrenchScrewdriver,
  bolt: HiOutlineBolt,
  droplet: HiOutlineWrench,
  hammer: HiOutlineWrenchScrewdriver,
  swatch: HiOutlinePaintBrush,
  cpu: HiOutlineCpuChip,
  code: HiOutlineCodeBracket,
  palette: HiOutlineSwatch,
  film: HiOutlineFilm,
  document: HiOutlineDocumentText,
  table: HiOutlineTableCells,
};

const CategoryIcon = ({ iconKey = 'sparkles', className = 'h-5 w-5', 'aria-hidden': ariaHidden = true }) => {
  const Icon = ICON_MAP[iconKey] || HiOutlineSparkles;
  return <Icon className={className} aria-hidden={ariaHidden} />;
};

export default CategoryIcon;
