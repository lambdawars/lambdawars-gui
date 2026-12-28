import { credits } from '../../../data/credits'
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
          <ul className={s.people}>
            {credits.map(({ name, did }) => (
              <li key={name}>
                <b>{name}</b> <small>{did}</small>
              </li>
            ))}
          </ul>
        </Scroll>
      </section>
      <aside className={cx(p.side, s.side)}>
        <img src={scene('side-rebels')} alt="" className={s.scene} />
        {crowd.map(unit => (
          <img key={unit} src={figure(unit)} alt="" className={s.figure} />
        ))}
        <p>
          <b>{credits.length} people</b> made Lambda Wars. Thank you all.
        </p>
      </aside>
    </>
  )
}
