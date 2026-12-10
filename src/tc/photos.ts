type TCPhoto = {src: string; caption: string; source: string; credit: string; position?: string}

const handbook = 'https://technovationchallenge.org/wp-content/uploads/2025/04/Technovation_Judge-Team-Building_Handbook-2025-April.pdf'

function photo(id: string, page: number, caption: string): TCPhoto {
  return {
    src: './assets/tc/photos/' + id + '.webp', caption, source: handbook + '#page=' + page,
    credit: 'Technovation · 2025 年评委手册，第 ' + page + ' 页',
  }
}

export const tcPhotos: Record<string, TCPhoto> = {
  'judge-panel': photo('judge-panel', 1, '评审席上，评委用话筒向现场团队发言。'),
  'summit-pitch': photo('summit-pitch', 3, '学生团队走到评审席前，向现场观众介绍项目。'),
  'prototype-demo': photo('prototype-demo', 4, '学生在展台上用平板演示应用，并展示配套原型。'),
  'team-work': photo('team-work', 5, '活动现场，几位参与者围在一起查看作品。'),
  'student-explains': photo('student-explains', 5, '学生在项目展板前向参观者作介绍。'),
  'booth-exchange': photo('booth-exchange', 5, '团队成员在展台前与来访者交流作品。'),
  'global-group': photo('global-group', 8, '来自不同国家和地区的参与者在活动现场合影。'),
  'student-medals': photo('student-medals', 9, '三位学生佩戴活动奖牌合影。'),
}
