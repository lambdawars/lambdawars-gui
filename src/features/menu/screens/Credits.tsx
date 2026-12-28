import { credits, everyone } from '../../../data/credits'
import { cx } from '../../../lib/cx'
import { Head } from '../Head'
import { Scroll } from '../kit'
import { figure, scene } from '../pictures'
import p from '../panes.module.css'
import s from './Credits.module.css'

const crowd = ['rebel-engineer', 'rebel-ar2', 'rebel-medic']

export function Credits() {
  return (
    <>
      <Head title="Credits" parent="home" />
      <section className={p.main}>
        <Scroll>
          {credits.map(({ title, people }, i) => (
            <div key={title} className={cx(s.group, !i && s.team)}>
              <h2>{title}</h2>
              <ul>
                {people.map(({ name, role }) => (
                  <li key={name}>
                    <b>{name}</b> {role && <small>{role}</small>}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </Scroll>
      </section>
      <aside className={cx(p.side, s.side)}>
        <img src={scene('side-rebels')} alt="" className={s.scene} />
        {crowd.map(unit => (
          <img key={unit} src={figure(unit)} alt="" className={s.figure} />
        ))}
        <p>
          <b>{everyone} people</b> made Lambda Wars. Thank you all.
        </p>
      </aside>
    </>
  )
}
