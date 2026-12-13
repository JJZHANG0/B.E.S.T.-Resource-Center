import {tracks} from './tracks'

export const makerTitles = [
  '2027 寒假人工智能创客马拉松',
  '从问题到工程作品',
  '六大主题导览',
  ...tracks.flatMap(track => [track.title, track.short + ' · 项目实践']),
  '营期与基地',
  '结营成果与报名',
]

export const makerHref = (page: number) =>
  '#maker-' + String(Math.max(1, Math.min(makerTitles.length, page))).padStart(2, '0')
