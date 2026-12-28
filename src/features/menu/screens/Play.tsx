import { categories } from '../../play/categories'
import { Cards } from '../Cards'
import { visit } from '../open'
import { Swap } from '../Swap'
import { Tabs } from '../Tabs'
import { Campaign } from './Campaign'
import s from './Play.module.css'

const order = categories.map(c => c.id)
const tabs = categories.map(c => ({
  id: c.id,
  label: (
    <>
      <c.icon size={28} aria-hidden /> {c.label}
    </>
  ),
}))

export function Play({ arg }: { arg: string }) {
  const [tab, mission] = arg.split('/')
  const id = order.includes(tab) ? tab : order[0]
  return (
    <>
      <Tabs tabs={tabs} value={id} onChange={to => visit(`play/${to}`, { replace: true })} className={s.tabs} />
      <Swap id={id} rank={id => order.indexOf(id)} className={s.stage}>
        {shown => (shown === 'campaign' ? <Campaign picked={mission} /> : <Cards modes={categories.find(c => c.id === shown)!.modes} />)}
      </Swap>
    </>
  )
}
