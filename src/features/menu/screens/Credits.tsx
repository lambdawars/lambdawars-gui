import { credits } from '../../../data/credits'
import { Head } from '../Head'
import { Mark, Scroll } from '../kit'
import { figure } from '../pictures'
import s from './Credits.module.css'

const crowd = ['rebel-engineer', 'combine-ar2', 'rebel-ar2', 'vortigaunt', 'rebel-medic', 'combine-elite', 'rebel-partisan']

export function Credits() {
  return (
    <>
      <Head title="Credits" parent="home" />
      <section className={s.roll}>
        <Scroll rolls>
          <div className={s.moving}>
            <div className={s.title}>
              <Mark size={150} />
              <h2>Lambda Wars</h2>
            </div>
            <dl className={s.people}>
              {credits.map(({ name, did }) => (
                <div key={name}>
                  <dt>{did}</dt>
                  <dd>{name}</dd>
                </div>
              ))}
            </dl>
            <div className={s.players}>
              <p>and most of all</p>
              <h2>You, the players</h2>
              <p>We make this game, and you bring it to life by playing it. Thank you.</p>
              <div className={s.crowd}>
                {crowd.map(unit => (
                  <img key={unit} src={figure(unit)} alt="" />
                ))}
              </div>
            </div>
          </div>
        </Scroll>
      </section>
    </>
  )
}
