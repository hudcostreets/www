import css from './PeopleGrid.module.scss'

export interface Person {
  name: string
  role: string
  /** Square-ish headshot under `public/`; without one, a striped placeholder. */
  photo?: string
}

/** Headshots with a name and role under each (event speakers, committees). `small` fits more per row. */
export default function PeopleGrid({ people, small }: { people: Person[], small?: boolean }) {
  return (
    <div className={`${css.grid} ${small ? css.small : ''}`}>
      {people.map(p => (
        <div key={`${p.name}-${p.role}`} className={css.person}>
          <div className={`${css.photo} ${p.photo ? '' : css.noPhoto}`}>
            {p.photo && <img src={p.photo} alt={p.name} loading="lazy" />}
          </div>
          <div className={`display ${css.name}`}>{p.name}</div>
          <div className={css.role}>{p.role}</div>
        </div>
      ))}
    </div>
  )
}
