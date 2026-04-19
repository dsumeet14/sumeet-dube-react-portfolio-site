import TagChip from '../../../components/shared/TagChip'
import { projectCategories } from '../../../data/projects'

export default function CategoryFilter({ active, onChange }) {
  return (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '0.5rem',
        marginBottom: '1.5rem',
      }}
    >
      {projectCategories.map((cat) => (
        <TagChip
          key={cat}
          label={cat}
          active={active === cat}
          onClick={() => onChange(cat)}
        />
      ))}
    </div>
  )
}
