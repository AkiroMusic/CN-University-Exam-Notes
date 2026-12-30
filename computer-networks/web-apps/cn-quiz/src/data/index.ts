import type { QSet, Question, Section, Subject } from '../types';
import { t1 } from './t1';
import { t2 } from './t2';
import { t3 } from './t3';
import { t4 } from './t4';
import { t5 } from './t5';
import { t6 } from './t6';
import { t7 } from './t7';
import { hw1, hw2, hw3 } from './hwA';
import { hw4, hw5, hw6 } from './hwB';

function finalize(set: QSet): QSet {
  set.sections.forEach((s, si) =>
    s.questions.forEach((q) => {
      q.id = `${set.id}-${si}-${q.no}`;
    }),
  );
  return set;
}

const test = (n: number, chapter: string, limit: number, qs: Question[], note?: string): QSet =>
  finalize({
    id: `t${n}`,
    group: 'test',
    title: `第 ${n} 次练习`,
    chapter,
    meta: `${qs.length} 题 · 限时 ${limit} 分钟`,
    note,
    sections: [{ questions: qs }],
  });

const hw = (id: string, title: string, chapter: string, sections: Section[], note?: string): QSet => {
  const n = sections.reduce((a, s) => a + s.questions.length, 0);
  return finalize({ id, group: 'hw', title, chapter, meta: `${n} 题`, note, sections });
};

export const SUBJECTS: Subject[] = [
  {
    id: 'net',
    name: '计算机网络',
    desc: '计算机网络',
    groups: [
      {
        id: 'test',
        name: '测试',
        desc: '7 套练习 · 185 题',
        sets: [
          test(1, '第 1 章 概述', 25, t1),
          test(2, '第 2 章 物理层', 30, t2),
          test(3, '第 3 章 数据链路层', 30, t3),
          test(4, '第 4 章 网络层与 IP 协议', 35, t4),
          test(5, '第 5 章 路由协议', 30, t5),
          test(6, '第 6–7 章 传输层与流量控制、拥塞控制', 30, t6, '本套覆盖第 6 章与第 7 章；末尾含少量第 4 章 NAT、第 8 章 FTP 综合题。'),
          test(7, '第 8 章 应用层', 50, t7, '本套以第 8 章为主，含少量第 4 章子网 / NAT 综合题。'),
        ],
      },
      {
        id: 'hw',
        name: '作业',
        desc: '6 次作业',
        sets: [
          hw('hw1', '第 1 次作业', '第 1 章 概述', hw1),
          hw('hw2', '第 2 次作业', '第 2 章 物理层', hw2),
          hw('hw3', '第 3 次作业', '第 3 章 数据链路层', hw3),
          hw('hw4', '作业 4（实践题）', '第 4 章 网络层与 IP 协议', hw4, '实践题没有标准答案：提交后会给出各系统的操作命令、输出的读法和需要标注的要点。'),
          hw('hw5', '作业 5', '第 4 章 + 第 5 章（跨章）', hw5, '本次作业跨第 4、5 两章，已按章分节。'),
          hw('hw6', '作业 6', '第 6 章 + 第 7 章（跨章）', hw6, '本次作业跨第 6、7 两章，已按章分节。'),
        ],
      },
    ],
  },
];

export const ALL_SETS: QSet[] = SUBJECTS.flatMap((s) => s.groups.flatMap((g) => g.sets));

export const flatQuestions = (set: QSet): Question[] => set.sections.flatMap((s) => s.questions);

