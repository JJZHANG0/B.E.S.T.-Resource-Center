import {TCGallery} from './TCGallery'
import {tcPhotos} from './photos'

const captions = {
  web: '网页作品示例 · 在地图上找到校园补水点。',
  hardware: '硬件原型示意 · 记录传感器输入与设备响应。',
  blocks: '积木工程示意 · 把点击事件、读取和界面更新连起来。',
  storyboard: '视频分镜示例 · 录下使用者完成一次地图查询的过程。',
  evidence: '测试记录示例 · 将反馈、改动和复测结果留在同一份笔记里。',
  judging: '评审环节示意 · 评委依据评分表查看团队作品。',
  feedback: '访谈记录示例 · 把用户的原话贴在对应的原型旁。',
  planner: '课程日程示意 · 线上准备与两天集训的学习安排。',
  lab: '开发准备示意 · 先梳理功能流程，再搭建可测试的原型。',
  portfolio: '项目档案示例 · 把可运行作品和说明文件归档。',
  fieldnotes: '现场观察示例 · 记下时间、地点和使用者遇到的困难。',
  business: '商业指导示意 · 把用户分群与价值假设放在一起检验。',
  computing: '计算指导示意 · 用流程图梳理输入、处理和输出。',
  engineering: '工程指导示意 · 对照电路原型记录每轮测试。',
} as const

export type StudioSubject = keyof typeof captions
export function StudioImage({subject,photoIds=[],label,caption=captions[subject]}:{subject:StudioSubject;photoIds?:readonly string[];label?:string;caption?:string}) {
  const teachingImage={src:'./assets/tc/studio/'+subject+'.svg',caption,credit:'STEMHUB 原创教学示意'}
  const photos=photoIds.map(id=>tcPhotos[id]).filter(Boolean).map(photo=>({
    ...photo,caption:'Technovation 官方手册现场图 · '+photo.caption,
  }))
  const images=[teachingImage,...photos]
  return <TCGallery className="tc-studio-image" label={label ?? caption.split(' · ')[0]} items={images}/>
}
