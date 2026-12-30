import type { Subject } from '../types';
import t1 from './db/t1';
import t2 from './db/t2';
import t3 from './db/t3';
import t4 from './db/t4';
import t5 from './db/t5';
import t6 from './db/t6';
import t7 from './db/t7';
import t8 from './db/t8';

/**
 * 层级：学科 → 类别（测试 / 作业 …）→ 单份 → 题目。
 * 新增学科或作业时，在这里追加一项即可，界面会自动按层级展示。
 */
export const subjects: Subject[] = [
  {
    id: 'db',
    name: '数据库课程',
    source: '章节测试',
    groups: [
      {
        kind: '测试',
        tests: [
          { id: 'db-t1', title: '第七章 数据库设计', questions: t1 },
          { id: 'db-t2', title: '第六章 规范化理论', questions: t2 },
          { id: 'db-t3', title: '第四、五章', questions: t3 },
          { id: 'db-t4', title: '第三章 关系数据库标准语言 SQL', questions: t4 },
          { id: 'db-t5', title: '第二章 关系数据库系统', questions: t5 },
          { id: 'db-t6', title: '第二章 关系数据库系统（二）', questions: t6 },
          { id: 'db-t7', title: '第一章 数据库系统概论（二）', questions: t7 },
          { id: 'db-t8', title: '第一章 数据库系统概述', questions: t8 },
        ],
      },
    ],
  },
];

export function locate(id: string) {
  for (const subject of subjects) {
    for (const group of subject.groups) {
      const index = group.tests.findIndex((t) => t.id === id);
      if (index >= 0) return { subject, group, test: group.tests[index], index };
    }
  }
  return null;
}

export const firstId = subjects[0].groups[0].tests[0].id;
