export type TrainingProject = {
  id: string
  title: string
  code: string
  category: string
  accessDigest?: string
} & (
  | { status: 'ready'; presentation: { kind: 'conrad' } | { kind: 'url'; href: string } }
  | { status: 'upcoming' }
)

export const conradProject: TrainingProject = {
  id: 'conrad',
  title: '康莱德创新挑战赛',
  code: 'CONRAD',
  category: '创新创业',
  status: 'ready',
  presentation: { kind: 'conrad' },
  accessDigest: '85f0ca5fbc45c38f7d12ad65c4147c0ffced7b6ec2b16670e3b912c17c1f93fd',
}

export const trainingProjects: TrainingProject[] = [
  conradProject,
  { id: 'bpa', title: 'BPA 美国商业全能挑战赛', code: 'BPA', category: '商业实践', status: 'upcoming' },
  { id: 'bpc', title: 'BPC 哈佛青年商业案例挑战赛', code: 'BPC', category: '商业案例', status: 'upcoming' },
  { id: 'dc', title: 'DC 钻石挑战赛', code: 'DC', category: '创新创业', status: 'upcoming' },
  { id: 'ctb', title: 'CTB 全国青年研究创新论坛', code: 'CTB', category: '学术研究', status: 'upcoming' },
  { id: 'ihosa', title: 'iHOSA 公益传媒研习', code: 'iHOSA', category: '公益传播', status: 'upcoming' },
  { id: 'tc', title: 'TC 美国青少年科技创新挑战赛', code: 'TC', category: '科技创新', status: 'ready', presentation: { kind: 'url', href: '#tc-01' } },
  { id: 'prime', title: 'PRIME 一对一工程定制科研课题', code: 'PRIME', category: '工程科研', status: 'upcoming' },
  { id: 'maker', title: '创客马拉松寒暑假学术营地', code: 'MAKER', category: '创客营地', status: 'ready', presentation: { kind: 'url', href: '#maker-01' } },
]
