// 常见地道近义词兜底映射（填空题填了地道近义词时判 🟡 算对但次优，不冤枉判错）
export const SYNONYM_FALLBACK_MAP = {
  "economic": {
    "financial": "financial 侧重金融、财务与资金层面，宏观经济/经济学层面用 economic 更贴切；另注意区分 economical（节俭省钱的）。"
  },
  "financial": {
    "economic": "economic 偏宏观经济层面，具体融资与财务资金支持用 financial 更贴切。"
  },
  "lately": {
    "recently": "recently 在此语境完全地道，已判定通过！本题原目标词为 lately（顺便记住 late 迟到 vs lately 最近）。"
  },
  "recently": {
    "lately": "lately 意思相同已判定通过！一般过去时中用 recently 更常见，现在完成时两者皆可。"
  },
  "nearly": {
    "almost": "almost 与 nearly 几乎等价，已判定通过！本题顺便强化 near（在附近）vs nearly（几乎）。"
  },
  "factor": {
    "element": "element 偏构成成分/元素，表示决定结果的关键因素用 factor 更地道。",
    "reason": "reason 偏具体原因，影响结果的客观因素用 factor 更贴切。"
  },
  "industry": {
    "sector": "sector 偏经济部门/板块，表示具体行业或工业常用 industry。",
    "business": "business 偏商业/生意，指整个产业或行业用 industry 更正式。"
  },
  "purchase": {
    "buy": "buy 意思完全正确（偏口语），正式书面或购票场景常用 purchase。"
  },
  "significant": {
    "important": "important 意思相近已通过，书面语强调“显著/重大”常用 significant。",
    "major": "major 偏“主要的”，强调统计或影响显著用 significant。"
  },
  "vital": {
    "crucial": "crucial 同样表示至关重要，非常地道！",
    "essential": "essential 强调不可或缺，与 vital 语境接近。",
    "important": "important 程度略轻，play a vital role 强调生死攸关/至关重要。"
  },
  "sufficient": {
    "enough": "enough 意思正确（偏口语），正式书面语常用 sufficient。",
    "adequate": "adequate 强调刚好够用，与 sufficient 非常接近。"
  },
  "method": {
    "way": "way 偏口语通用，强调系统方法用 method 更正式。",
    "approach": "approach 侧重切入角度与处理方式，与 method 相近。"
  },
  "strategy": {
    "plan": "plan 偏具体计划，整体策略/战略用 strategy 更准确。",
    "method": "method 偏具体方法，宏观应对策略用 strategy 更贴切。"
  },
  "outcome": {
    "result": "result 通用「结果」，书面语强调最终结果/后果常用 outcome。"
  },
  "issue": {
    "problem": "problem 偏具体困难，公共议题或争议问题常用 issue。"
  },
  "maintain": {
    "keep": "keep 偏口语，书面表达「维持作息/关系/平衡」用 maintain 更正式。"
  },
  "reduce": {
    "decrease": "decrease 侧重数量自然下降，人为降低/削减常用 reduce。",
    "lower": "lower 侧重调低水平/价格，与 reduce 意思相近。"
  },
  "improve": {
    "enhance": "enhance 侧重进一步提升品质，与 improve 相近。"
  },
  "reveal": {
    "show": "show 较口语，调查/数据「揭示、披露」常用 reveal。"
  },
  "occur": {
    "happen": "happen 偏口语，书面语表示事件发生常用 occur。"
  },
  "require": {
    "need": "need 偏口语，正式规定或条件「要求/需要」常用 require。"
  },
  "respond": {
    "reply": "reply 偏口语回复消息，正式「作出反应/回应」用 respond。",
    "answer": "answer 偏回答问题，泛指回应刺激或情况用 respond。"
  },
  "obvious": {
    "clear": "clear 偏清晰明了，强调显而易见用 obvious。",
    "evident": "evident 偏有据可查的明显，与 obvious 非常接近。",
    "apparent": "obvious 侧重一目了然，apparent/evident 侧重由迹象或证据显露。"
  },
  "eventually": {
    "finally": "finally 意思相近已通过，eventually 更强调经历漫长过程后的「最终」。"
  },
  "therefore": {
    "thus": "thus 同样表示「因此」，非常地道！",
    "so": "so 偏口语，书面正式因果衔接用 therefore。",
    "consequently": "therefore 侧重逻辑推理总结，consequently/thus 均可表因果“因此”。",
    "hence": "therefore 侧重逻辑推理总结，consequently/thus 均可表因果“因此”。"
  },
  "address": {
    "solve": "address 作动词表正式“处理/解决”，与 solve/handle/tackle 语义相近。",
    "handle": "address 作动词表正式“处理/解决”，与 solve/handle/tackle 语义相近。",
    "tackle": "address 作动词表正式“处理/解决”，与 solve/handle/tackle 语义相近。"
  },
  "solve": {
    "address": "solve 侧重解开具体难题，resolve/address/handle 均可表解决。",
    "handle": "solve 侧重解开具体难题，resolve/address/handle 均可表解决。",
    "resolve": "solve 侧重解开具体难题，resolve/address/handle 均可表解决。"
  },
  "apparent": {
    "obvious": "apparent 侧重表面显而易见，与 obvious/evident 为近义替换。",
    "evident": "apparent 侧重表面显而易见，与 obvious/evident 为近义替换。"
  },
  "consequently": {
    "therefore": "consequently 侧重客观后果，与 therefore/thus 同属因果副词。",
    "thus": "consequently 侧重客观后果，与 therefore/thus 同属因果副词。"
  },
  "however": {
    "nevertheless": "however 表强转折，nevertheless 侧重让步转折“尽管如此”。",
    "yet": "however 表强转折，nevertheless 侧重让步转折“尽管如此”。"
  },
  "furthermore": {
    "moreover": "均表递进补充“此外/而且”。",
    "besides": "均表递进补充“此外/而且”。",
    "additionally": "均表递进补充“此外/而且”。"
  },
  "almost": {
    "nearly": "almost 与 nearly 均表“几乎”，日常语境常可互换。"
  },
  "enough": {
    "sufficient": "sufficient/adequate 为 enough 的正式书面同义词。",
    "adequate": "sufficient/adequate 为 enough 的正式书面同义词。"
  },
  "result": {
    "outcome": "outcome 侧重最终结果，consequence 侧重（常为负面的）后果。",
    "consequence": "outcome 侧重最终结果，consequence 侧重（常为负面的）后果。"
  },
  "acquire": {
    "obtain": "acquire 侧重经努力习得/获得，与 obtain/gain 语义相近。",
    "gain": "acquire 侧重经努力习得/获得，与 obtain/gain 语义相近。",
    "get": "acquire 侧重经努力习得/获得，与 obtain/gain 语义相近。"
  },
  "adapt": {
    "adjust": "adapt to 与 adjust to 均表“适应”。"
  },
  "assist": {
    "help": "assist 较 help 更正式，均表“协助/帮助”。",
    "aid": "assist 较 help 更正式，均表“协助/帮助”。"
  },
  "approach": {
    "method": "approach 作名词表“方法/途径”，常与介词 to 搭配。",
    "way": "approach 作名词表“方法/途径”，常与介词 to 搭配。"
  },
  "attempt": {
    "try": "attempt 较 try 更正式，均表“尝试”。",
    "effort": "attempt 较 try 更正式，均表“尝试”。"
  },
  "abandon": {
    "desert": "abandon 与 desert 均可表“抛弃/遗弃”。",
    "give up": "abandon 与 desert 均可表“抛弃/遗弃”。"
  },
  "complicated": {
    "complex": "高考阅读高频同义改写：complicated = complex（复杂的）。"
  },
  "merely": {
    "only": "merely 较 only 更书面，均表“仅仅”。",
    "just": "merely 较 only 更书面，均表“仅仅”。",
    "simply": "merely 较 only 更书面，均表“仅仅”。"
  },
  "reluctant": {
    "unwilling": "be reluctant to do = be unwilling to do（不情愿做某事）。"
  },
  "buy": {
    "purchase": "purchase 为 buy 的正式书面表达。"
  },
  "beat": {
    "defeat": "beat 与 defeat 后均接对手，表“打败”。"
  }
};
