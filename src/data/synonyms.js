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
    "buy": "buy 意思完全正确（偏口语），正式书面或购票场景常用 purchase。",
    "shop": "「shop」与「purchase」意思相近，已判定通过！均含“买/购物”之意：buy 最口语通用，shop 偏去商店逛街买东西，purchase 偏正式书面购买。"
  },
  "significant": {
    "important": "important 意思相近已通过，书面语强调“显著/重大”常用 significant。",
    "major": "major 偏“主要的”，强调统计或影响显著用 significant。",
    "vital": "「vital」与「significant」意思相近，已判定通过！均表“重要/关键”：important 通用，significant 偏显著重大，vital/crucial/essential 强调至关重要不可或缺。",
    "crucial": "「crucial」与「significant」意思相近，已判定通过！均表“重要/关键”：important 通用，significant 偏显著重大，vital/crucial/essential 强调至关重要不可或缺。",
    "essential": "「essential」与「significant」意思相近，已判定通过！均表“重要/关键”：important 通用，significant 偏显著重大，vital/crucial/essential 强调至关重要不可或缺。"
  },
  "vital": {
    "crucial": "crucial 同样表示至关重要，非常地道！",
    "essential": "essential 强调不可或缺，与 vital 语境接近。",
    "important": "important 程度略轻，play a vital role 强调生死攸关/至关重要。",
    "significant": "「significant」与「vital」意思相近，已判定通过！均表“重要/关键”：important 通用，significant 偏显著重大，vital/crucial/essential 强调至关重要不可或缺。",
    "major": "「major」与「vital」意思相近，已判定通过！均表“重要/关键”：important 通用，significant 偏显著重大，vital/crucial/essential 强调至关重要不可或缺。"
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
    "keep": "keep 偏口语，书面表达「维持作息/关系/平衡」用 maintain 更正式。",
    "preserve": "「preserve」与「maintain」意思相近，已判定通过！均表“保持/维持”：keep 偏口语，maintain 偏维持状态/关系，retain 偏保留不失。",
    "retain": "「retain」与「maintain」意思相近，已判定通过！均表“保持/维持”：keep 偏口语，maintain 偏维持状态/关系，retain 偏保留不失。"
  },
  "reduce": {
    "decrease": "decrease 侧重数量自然下降，人为降低/削减常用 reduce。",
    "lower": "lower 侧重调低水平/价格，与 reduce 意思相近。"
  },
  "improve": {
    "enhance": "enhance 侧重进一步提升品质，与 improve 相近。"
  },
  "reveal": {
    "show": "show 较口语，调查/数据「揭示、披露」常用 reveal。",
    "display": "「display」与「reveal」意思相近，已判定通过！均表“展示/表明”：show 通用，display 偏陈列展示，demonstrate 偏论证演示，reveal 偏揭示。",
    "demonstrate": "「demonstrate」与「reveal」意思相近，已判定通过！均表“展示/表明”：show 通用，display 偏陈列展示，demonstrate 偏论证演示，reveal 偏揭示。",
    "indicate": "「indicate」与「reveal」意思相近，已判定通过！均表“展示/表明”：show 通用，display 偏陈列展示，demonstrate 偏论证演示，reveal 偏揭示。"
  },
  "occur": {
    "happen": "happen 偏口语，书面语表示事件发生常用 occur。"
  },
  "require": {
    "need": "need 偏口语，正式规定或条件「要求/需要」常用 require。",
    "demand": "「demand」与「require」意思相近，已判定通过！均表“需要/要求”：need 通用，require 偏正式规定需要，demand 偏强烈要求。"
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
    "tackle": "address 作动词表正式“处理/解决”，与 solve/handle/tackle 语义相近。",
    "settle": "「settle」与「address」意思相近，已判定通过！均表“解决/处理”：solve 偏解出答案/难题，settle 偏平息争议，address/tackle 偏正式着手应对。"
  },
  "solve": {
    "address": "solve 侧重解开具体难题，resolve/address/handle 均可表解决。",
    "handle": "solve 侧重解开具体难题，resolve/address/handle 均可表解决。",
    "resolve": "solve 侧重解开具体难题，resolve/address/handle 均可表解决。",
    "settle": "「settle」与「solve」意思相近，已判定通过！均表“解决/处理”：solve 偏解出答案/难题，settle 偏平息争议，address/tackle 偏正式着手应对。",
    "tackle": "「tackle」与「solve」意思相近，已判定通过！均表“解决/处理”：solve 偏解出答案/难题，settle 偏平息争议，address/tackle 偏正式着手应对。"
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
    "purchase": "purchase 为 buy 的正式书面表达。",
    "shop": "「shop」与「buy」意思相近，已判定通过！均含“买/购物”之意：buy 最口语通用，shop 偏去商店逛街买东西，purchase 偏正式书面购买。"
  },
  "beat": {
    "defeat": "beat 与 defeat 后均接对手，表“打败”。"
  },
  "protect": {
    "preserve": "「preserve」与「protect」意思相近，已判定通过！均含“保护/守护”之意：protect 泛指保护免受伤害，preserve 偏保存/维护原状，defend 偏防御，guard 偏守卫，conserve 偏节约保护资源。",
    "defend": "「defend」与「protect」意思相近，已判定通过！均含“保护/守护”之意：protect 泛指保护免受伤害，preserve 偏保存/维护原状，defend 偏防御，guard 偏守卫，conserve 偏节约保护资源。",
    "guard": "「guard」与「protect」意思相近，已判定通过！均含“保护/守护”之意：protect 泛指保护免受伤害，preserve 偏保存/维护原状，defend 偏防御，guard 偏守卫，conserve 偏节约保护资源。",
    "conserve": "「conserve」与「protect」意思相近，已判定通过！均含“保护/守护”之意：protect 泛指保护免受伤害，preserve 偏保存/维护原状，defend 偏防御，guard 偏守卫，conserve 偏节约保护资源。"
  },
  "preserve": {
    "protect": "「protect」与「preserve」意思相近，已判定通过！均含“保护/守护”之意：protect 泛指保护免受伤害，preserve 偏保存/维护原状，defend 偏防御，guard 偏守卫，conserve 偏节约保护资源。",
    "defend": "「defend」与「preserve」意思相近，已判定通过！均含“保护/守护”之意：protect 泛指保护免受伤害，preserve 偏保存/维护原状，defend 偏防御，guard 偏守卫，conserve 偏节约保护资源。",
    "guard": "「guard」与「preserve」意思相近，已判定通过！均含“保护/守护”之意：protect 泛指保护免受伤害，preserve 偏保存/维护原状，defend 偏防御，guard 偏守卫，conserve 偏节约保护资源。",
    "conserve": "「conserve」与「preserve」意思相近，已判定通过！均含“保护/守护”之意：protect 泛指保护免受伤害，preserve 偏保存/维护原状，defend 偏防御，guard 偏守卫，conserve 偏节约保护资源。",
    "keep": "「keep」与「preserve」意思相近，已判定通过！均表“保持/维持”：keep 偏口语，maintain 偏维持状态/关系，retain 偏保留不失。",
    "maintain": "「maintain」与「preserve」意思相近，已判定通过！均表“保持/维持”：keep 偏口语，maintain 偏维持状态/关系，retain 偏保留不失。",
    "retain": "「retain」与「preserve」意思相近，已判定通过！均表“保持/维持”：keep 偏口语，maintain 偏维持状态/关系，retain 偏保留不失。"
  },
  "defend": {
    "protect": "「protect」与「defend」意思相近，已判定通过！均含“保护/守护”之意：protect 泛指保护免受伤害，preserve 偏保存/维护原状，defend 偏防御，guard 偏守卫，conserve 偏节约保护资源。",
    "preserve": "「preserve」与「defend」意思相近，已判定通过！均含“保护/守护”之意：protect 泛指保护免受伤害，preserve 偏保存/维护原状，defend 偏防御，guard 偏守卫，conserve 偏节约保护资源。",
    "guard": "「guard」与「defend」意思相近，已判定通过！均含“保护/守护”之意：protect 泛指保护免受伤害，preserve 偏保存/维护原状，defend 偏防御，guard 偏守卫，conserve 偏节约保护资源。",
    "conserve": "「conserve」与「defend」意思相近，已判定通过！均含“保护/守护”之意：protect 泛指保护免受伤害，preserve 偏保存/维护原状，defend 偏防御，guard 偏守卫，conserve 偏节约保护资源。"
  },
  "guard": {
    "protect": "「protect」与「guard」意思相近，已判定通过！均含“保护/守护”之意：protect 泛指保护免受伤害，preserve 偏保存/维护原状，defend 偏防御，guard 偏守卫，conserve 偏节约保护资源。",
    "preserve": "「preserve」与「guard」意思相近，已判定通过！均含“保护/守护”之意：protect 泛指保护免受伤害，preserve 偏保存/维护原状，defend 偏防御，guard 偏守卫，conserve 偏节约保护资源。",
    "defend": "「defend」与「guard」意思相近，已判定通过！均含“保护/守护”之意：protect 泛指保护免受伤害，preserve 偏保存/维护原状，defend 偏防御，guard 偏守卫，conserve 偏节约保护资源。",
    "conserve": "「conserve」与「guard」意思相近，已判定通过！均含“保护/守护”之意：protect 泛指保护免受伤害，preserve 偏保存/维护原状，defend 偏防御，guard 偏守卫，conserve 偏节约保护资源。"
  },
  "conserve": {
    "protect": "「protect」与「conserve」意思相近，已判定通过！均含“保护/守护”之意：protect 泛指保护免受伤害，preserve 偏保存/维护原状，defend 偏防御，guard 偏守卫，conserve 偏节约保护资源。",
    "preserve": "「preserve」与「conserve」意思相近，已判定通过！均含“保护/守护”之意：protect 泛指保护免受伤害，preserve 偏保存/维护原状，defend 偏防御，guard 偏守卫，conserve 偏节约保护资源。",
    "defend": "「defend」与「conserve」意思相近，已判定通过！均含“保护/守护”之意：protect 泛指保护免受伤害，preserve 偏保存/维护原状，defend 偏防御，guard 偏守卫，conserve 偏节约保护资源。",
    "guard": "「guard」与「conserve」意思相近，已判定通过！均含“保护/守护”之意：protect 泛指保护免受伤害，preserve 偏保存/维护原状，defend 偏防御，guard 偏守卫，conserve 偏节约保护资源。"
  },
  "shop": {
    "buy": "「buy」与「shop」意思相近，已判定通过！均含“买/购物”之意：buy 最口语通用，shop 偏去商店逛街买东西，purchase 偏正式书面购买。",
    "purchase": "「purchase」与「shop」意思相近，已判定通过！均含“买/购物”之意：buy 最口语通用，shop 偏去商店逛街买东西，purchase 偏正式书面购买。"
  },
  "allow": {
    "permit": "「permit」与「allow」意思相近，已判定通过！均表“允许”：allow 较口语通用，permit 较正式（常指规章/官方许可）。"
  },
  "permit": {
    "allow": "「allow」与「permit」意思相近，已判定通过！均表“允许”：allow 较口语通用，permit 较正式（常指规章/官方许可）。"
  },
  "start": {
    "begin": "「begin」与「start」意思相近，已判定通过！均表“开始”：start 偏启动/开动，begin 偏正式书面开始，launch 偏发起/推出。",
    "launch": "「launch」与「start」意思相近，已判定通过！均表“开始”：start 偏启动/开动，begin 偏正式书面开始，launch 偏发起/推出。"
  },
  "begin": {
    "start": "「start」与「begin」意思相近，已判定通过！均表“开始”：start 偏启动/开动，begin 偏正式书面开始，launch 偏发起/推出。",
    "launch": "「launch」与「begin」意思相近，已判定通过！均表“开始”：start 偏启动/开动，begin 偏正式书面开始，launch 偏发起/推出。"
  },
  "launch": {
    "start": "「start」与「launch」意思相近，已判定通过！均表“开始”：start 偏启动/开动，begin 偏正式书面开始，launch 偏发起/推出。",
    "begin": "「begin」与「launch」意思相近，已判定通过！均表“开始”：start 偏启动/开动，begin 偏正式书面开始，launch 偏发起/推出。"
  },
  "end": {
    "finish": "「finish」与「end」意思相近，已判定通过！均表“结束/完成”：finish 偏做完某事，complete 偏完整竣工，end 偏终止。",
    "complete": "「complete」与「end」意思相近，已判定通过！均表“结束/完成”：finish 偏做完某事，complete 偏完整竣工，end 偏终止。"
  },
  "finish": {
    "end": "「end」与「finish」意思相近，已判定通过！均表“结束/完成”：finish 偏做完某事，complete 偏完整竣工，end 偏终止。",
    "complete": "「complete」与「finish」意思相近，已判定通过！均表“结束/完成”：finish 偏做完某事，complete 偏完整竣工，end 偏终止。"
  },
  "complete": {
    "end": "「end」与「complete」意思相近，已判定通过！均表“结束/完成”：finish 偏做完某事，complete 偏完整竣工，end 偏终止。",
    "finish": "「finish」与「complete」意思相近，已判定通过！均表“结束/完成”：finish 偏做完某事，complete 偏完整竣工，end 偏终止。"
  },
  "big": {
    "large": "「large」与「big」意思相近，已判定通过！均表“大的”：big 较口语，large 偏面积/数量大，huge/enormous 强调极其庞大。",
    "huge": "「huge」与「big」意思相近，已判定通过！均表“大的”：big 较口语，large 偏面积/数量大，huge/enormous 强调极其庞大。",
    "enormous": "「enormous」与「big」意思相近，已判定通过！均表“大的”：big 较口语，large 偏面积/数量大，huge/enormous 强调极其庞大。",
    "giant": "「giant」与「big」意思相近，已判定通过！均表“大的”：big 较口语，large 偏面积/数量大，huge/enormous 强调极其庞大。"
  },
  "large": {
    "big": "「big」与「large」意思相近，已判定通过！均表“大的”：big 较口语，large 偏面积/数量大，huge/enormous 强调极其庞大。",
    "huge": "「huge」与「large」意思相近，已判定通过！均表“大的”：big 较口语，large 偏面积/数量大，huge/enormous 强调极其庞大。",
    "enormous": "「enormous」与「large」意思相近，已判定通过！均表“大的”：big 较口语，large 偏面积/数量大，huge/enormous 强调极其庞大。",
    "giant": "「giant」与「large」意思相近，已判定通过！均表“大的”：big 较口语，large 偏面积/数量大，huge/enormous 强调极其庞大。"
  },
  "huge": {
    "big": "「big」与「huge」意思相近，已判定通过！均表“大的”：big 较口语，large 偏面积/数量大，huge/enormous 强调极其庞大。",
    "large": "「large」与「huge」意思相近，已判定通过！均表“大的”：big 较口语，large 偏面积/数量大，huge/enormous 强调极其庞大。",
    "enormous": "「enormous」与「huge」意思相近，已判定通过！均表“大的”：big 较口语，large 偏面积/数量大，huge/enormous 强调极其庞大。",
    "giant": "「giant」与「huge」意思相近，已判定通过！均表“大的”：big 较口语，large 偏面积/数量大，huge/enormous 强调极其庞大。"
  },
  "enormous": {
    "big": "「big」与「enormous」意思相近，已判定通过！均表“大的”：big 较口语，large 偏面积/数量大，huge/enormous 强调极其庞大。",
    "large": "「large」与「enormous」意思相近，已判定通过！均表“大的”：big 较口语，large 偏面积/数量大，huge/enormous 强调极其庞大。",
    "huge": "「huge」与「enormous」意思相近，已判定通过！均表“大的”：big 较口语，large 偏面积/数量大，huge/enormous 强调极其庞大。",
    "giant": "「giant」与「enormous」意思相近，已判定通过！均表“大的”：big 较口语，large 偏面积/数量大，huge/enormous 强调极其庞大。"
  },
  "giant": {
    "big": "「big」与「giant」意思相近，已判定通过！均表“大的”：big 较口语，large 偏面积/数量大，huge/enormous 强调极其庞大。",
    "large": "「large」与「giant」意思相近，已判定通过！均表“大的”：big 较口语，large 偏面积/数量大，huge/enormous 强调极其庞大。",
    "huge": "「huge」与「giant」意思相近，已判定通过！均表“大的”：big 较口语，large 偏面积/数量大，huge/enormous 强调极其庞大。",
    "enormous": "「enormous」与「giant」意思相近，已判定通过！均表“大的”：big 较口语，large 偏面积/数量大，huge/enormous 强调极其庞大。"
  },
  "fast": {
    "quick": "「quick」与「fast」意思相近，已判定通过！均表“快的”：fast 偏速度本身，quick 偏反应/动作敏捷，rapid 偏变化迅速。",
    "rapid": "「rapid」与「fast」意思相近，已判定通过！均表“快的”：fast 偏速度本身，quick 偏反应/动作敏捷，rapid 偏变化迅速。",
    "swift": "「swift」与「fast」意思相近，已判定通过！均表“快的”：fast 偏速度本身，quick 偏反应/动作敏捷，rapid 偏变化迅速。"
  },
  "quick": {
    "fast": "「fast」与「quick」意思相近，已判定通过！均表“快的”：fast 偏速度本身，quick 偏反应/动作敏捷，rapid 偏变化迅速。",
    "rapid": "「rapid」与「quick」意思相近，已判定通过！均表“快的”：fast 偏速度本身，quick 偏反应/动作敏捷，rapid 偏变化迅速。",
    "swift": "「swift」与「quick」意思相近，已判定通过！均表“快的”：fast 偏速度本身，quick 偏反应/动作敏捷，rapid 偏变化迅速。"
  },
  "rapid": {
    "fast": "「fast」与「rapid」意思相近，已判定通过！均表“快的”：fast 偏速度本身，quick 偏反应/动作敏捷，rapid 偏变化迅速。",
    "quick": "「quick」与「rapid」意思相近，已判定通过！均表“快的”：fast 偏速度本身，quick 偏反应/动作敏捷，rapid 偏变化迅速。",
    "swift": "「swift」与「rapid」意思相近，已判定通过！均表“快的”：fast 偏速度本身，quick 偏反应/动作敏捷，rapid 偏变化迅速。"
  },
  "swift": {
    "fast": "「fast」与「swift」意思相近，已判定通过！均表“快的”：fast 偏速度本身，quick 偏反应/动作敏捷，rapid 偏变化迅速。",
    "quick": "「quick」与「swift」意思相近，已判定通过！均表“快的”：fast 偏速度本身，quick 偏反应/动作敏捷，rapid 偏变化迅速。",
    "rapid": "「rapid」与「swift」意思相近，已判定通过！均表“快的”：fast 偏速度本身，quick 偏反应/动作敏捷，rapid 偏变化迅速。"
  },
  "help": {
    "assist": "「assist」与「help」意思相近，已判定通过！均表“帮助”：help 最常用，assist 偏正式协助，aid 偏援助/救助。",
    "aid": "「aid」与「help」意思相近，已判定通过！均表“帮助”：help 最常用，assist 偏正式协助，aid 偏援助/救助。"
  },
  "aid": {
    "help": "「help」与「aid」意思相近，已判定通过！均表“帮助”：help 最常用，assist 偏正式协助，aid 偏援助/救助。",
    "assist": "「assist」与「aid」意思相近，已判定通过！均表“帮助”：help 最常用，assist 偏正式协助，aid 偏援助/救助。"
  },
  "settle": {
    "solve": "「solve」与「settle」意思相近，已判定通过！均表“解决/处理”：solve 偏解出答案/难题，settle 偏平息争议，address/tackle 偏正式着手应对。",
    "address": "「address」与「settle」意思相近，已判定通过！均表“解决/处理”：solve 偏解出答案/难题，settle 偏平息争议，address/tackle 偏正式着手应对。",
    "handle": "「handle」与「settle」意思相近，已判定通过！均表“解决/处理”：solve 偏解出答案/难题，settle 偏平息争议，address/tackle 偏正式着手应对。",
    "tackle": "「tackle」与「settle」意思相近，已判定通过！均表“解决/处理”：solve 偏解出答案/难题，settle 偏平息争议，address/tackle 偏正式着手应对。"
  },
  "handle": {
    "solve": "「solve」与「handle」意思相近，已判定通过！均表“解决/处理”：solve 偏解出答案/难题，settle 偏平息争议，address/tackle 偏正式着手应对。",
    "settle": "「settle」与「handle」意思相近，已判定通过！均表“解决/处理”：solve 偏解出答案/难题，settle 偏平息争议，address/tackle 偏正式着手应对。",
    "address": "「address」与「handle」意思相近，已判定通过！均表“解决/处理”：solve 偏解出答案/难题，settle 偏平息争议，address/tackle 偏正式着手应对。",
    "tackle": "「tackle」与「handle」意思相近，已判定通过！均表“解决/处理”：solve 偏解出答案/难题，settle 偏平息争议，address/tackle 偏正式着手应对。"
  },
  "tackle": {
    "solve": "「solve」与「tackle」意思相近，已判定通过！均表“解决/处理”：solve 偏解出答案/难题，settle 偏平息争议，address/tackle 偏正式着手应对。",
    "settle": "「settle」与「tackle」意思相近，已判定通过！均表“解决/处理”：solve 偏解出答案/难题，settle 偏平息争议，address/tackle 偏正式着手应对。",
    "address": "「address」与「tackle」意思相近，已判定通过！均表“解决/处理”：solve 偏解出答案/难题，settle 偏平息争议，address/tackle 偏正式着手应对。",
    "handle": "「handle」与「tackle」意思相近，已判定通过！均表“解决/处理”：solve 偏解出答案/难题，settle 偏平息争议，address/tackle 偏正式着手应对。"
  },
  "keep": {
    "maintain": "「maintain」与「keep」意思相近，已判定通过！均表“保持/维持”：keep 偏口语，maintain 偏维持状态/关系，retain 偏保留不失。",
    "preserve": "「preserve」与「keep」意思相近，已判定通过！均表“保持/维持”：keep 偏口语，maintain 偏维持状态/关系，retain 偏保留不失。",
    "retain": "「retain」与「keep」意思相近，已判定通过！均表“保持/维持”：keep 偏口语，maintain 偏维持状态/关系，retain 偏保留不失。"
  },
  "retain": {
    "keep": "「keep」与「retain」意思相近，已判定通过！均表“保持/维持”：keep 偏口语，maintain 偏维持状态/关系，retain 偏保留不失。",
    "maintain": "「maintain」与「retain」意思相近，已判定通过！均表“保持/维持”：keep 偏口语，maintain 偏维持状态/关系，retain 偏保留不失。",
    "preserve": "「preserve」与「retain」意思相近，已判定通过！均表“保持/维持”：keep 偏口语，maintain 偏维持状态/关系，retain 偏保留不失。"
  },
  "choose": {
    "select": "「select」与「choose」意思相近，已判定通过！均表“选择”：choose 通用，select 偏精挑细选，pick 偏口语随手挑选。",
    "pick": "「pick」与「choose」意思相近，已判定通过！均表“选择”：choose 通用，select 偏精挑细选，pick 偏口语随手挑选。"
  },
  "select": {
    "choose": "「choose」与「select」意思相近，已判定通过！均表“选择”：choose 通用，select 偏精挑细选，pick 偏口语随手挑选。",
    "pick": "「pick」与「select」意思相近，已判定通过！均表“选择”：choose 通用，select 偏精挑细选，pick 偏口语随手挑选。"
  },
  "pick": {
    "choose": "「choose」与「pick」意思相近，已判定通过！均表“选择”：choose 通用，select 偏精挑细选，pick 偏口语随手挑选。",
    "select": "「select」与「pick」意思相近，已判定通过！均表“选择”：choose 通用，select 偏精挑细选，pick 偏口语随手挑选。"
  },
  "find": {
    "discover": "「discover」与「find」意思相近，已判定通过！均表“发现/找到”：find 通用，discover 偏发现原本存在但未知的事物，locate 偏定位。",
    "locate": "「locate」与「find」意思相近，已判定通过！均表“发现/找到”：find 通用，discover 偏发现原本存在但未知的事物，locate 偏定位。"
  },
  "discover": {
    "find": "「find」与「discover」意思相近，已判定通过！均表“发现/找到”：find 通用，discover 偏发现原本存在但未知的事物，locate 偏定位。",
    "locate": "「locate」与「discover」意思相近，已判定通过！均表“发现/找到”：find 通用，discover 偏发现原本存在但未知的事物，locate 偏定位。"
  },
  "locate": {
    "find": "「find」与「locate」意思相近，已判定通过！均表“发现/找到”：find 通用，discover 偏发现原本存在但未知的事物，locate 偏定位。",
    "discover": "「discover」与「locate」意思相近，已判定通过！均表“发现/找到”：find 通用，discover 偏发现原本存在但未知的事物，locate 偏定位。"
  },
  "give": {
    "offer": "「offer」与「give」意思相近，已判定通过！均表“提供/给予”：give 最通用，offer 偏主动提出，provide/supply 偏正式供应。",
    "provide": "「provide」与「give」意思相近，已判定通过！均表“提供/给予”：give 最通用，offer 偏主动提出，provide/supply 偏正式供应。",
    "supply": "「supply」与「give」意思相近，已判定通过！均表“提供/给予”：give 最通用，offer 偏主动提出，provide/supply 偏正式供应。"
  },
  "offer": {
    "give": "「give」与「offer」意思相近，已判定通过！均表“提供/给予”：give 最通用，offer 偏主动提出，provide/supply 偏正式供应。",
    "provide": "「provide」与「offer」意思相近，已判定通过！均表“提供/给予”：give 最通用，offer 偏主动提出，provide/supply 偏正式供应。",
    "supply": "「supply」与「offer」意思相近，已判定通过！均表“提供/给予”：give 最通用，offer 偏主动提出，provide/supply 偏正式供应。"
  },
  "provide": {
    "give": "「give」与「provide」意思相近，已判定通过！均表“提供/给予”：give 最通用，offer 偏主动提出，provide/supply 偏正式供应。",
    "offer": "「offer」与「provide」意思相近，已判定通过！均表“提供/给予”：give 最通用，offer 偏主动提出，provide/supply 偏正式供应。",
    "supply": "「supply」与「provide」意思相近，已判定通过！均表“提供/给予”：give 最通用，offer 偏主动提出，provide/supply 偏正式供应。"
  },
  "supply": {
    "give": "「give」与「supply」意思相近，已判定通过！均表“提供/给予”：give 最通用，offer 偏主动提出，provide/supply 偏正式供应。",
    "offer": "「offer」与「supply」意思相近，已判定通过！均表“提供/给予”：give 最通用，offer 偏主动提出，provide/supply 偏正式供应。",
    "provide": "「provide」与「supply」意思相近，已判定通过！均表“提供/给予”：give 最通用，offer 偏主动提出，provide/supply 偏正式供应。"
  },
  "refuse": {
    "reject": "「reject」与「refuse」意思相近，已判定通过！均表“拒绝”：refuse 通用，reject 偏断然驳回，decline 偏委婉谢绝。",
    "decline": "「decline」与「refuse」意思相近，已判定通过！均表“拒绝”：refuse 通用，reject 偏断然驳回，decline 偏委婉谢绝。"
  },
  "reject": {
    "refuse": "「refuse」与「reject」意思相近，已判定通过！均表“拒绝”：refuse 通用，reject 偏断然驳回，decline 偏委婉谢绝。",
    "decline": "「decline」与「reject」意思相近，已判定通过！均表“拒绝”：refuse 通用，reject 偏断然驳回，decline 偏委婉谢绝。"
  },
  "decline": {
    "refuse": "「refuse」与「decline」意思相近，已判定通过！均表“拒绝”：refuse 通用，reject 偏断然驳回，decline 偏委婉谢绝。",
    "reject": "「reject」与「decline」意思相近，已判定通过！均表“拒绝”：refuse 通用，reject 偏断然驳回，decline 偏委婉谢绝。"
  },
  "change": {
    "alter": "「alter」与「change」意思相近，已判定通过！均表“改变”：change 通用，alter 偏局部改动，transform 偏彻底改变，modify 偏微调修改。",
    "transform": "「transform」与「change」意思相近，已判定通过！均表“改变”：change 通用，alter 偏局部改动，transform 偏彻底改变，modify 偏微调修改。",
    "modify": "「modify」与「change」意思相近，已判定通过！均表“改变”：change 通用，alter 偏局部改动，transform 偏彻底改变，modify 偏微调修改。"
  },
  "alter": {
    "change": "「change」与「alter」意思相近，已判定通过！均表“改变”：change 通用，alter 偏局部改动，transform 偏彻底改变，modify 偏微调修改。",
    "transform": "「transform」与「alter」意思相近，已判定通过！均表“改变”：change 通用，alter 偏局部改动，transform 偏彻底改变，modify 偏微调修改。",
    "modify": "「modify」与「alter」意思相近，已判定通过！均表“改变”：change 通用，alter 偏局部改动，transform 偏彻底改变，modify 偏微调修改。"
  },
  "transform": {
    "change": "「change」与「transform」意思相近，已判定通过！均表“改变”：change 通用，alter 偏局部改动，transform 偏彻底改变，modify 偏微调修改。",
    "alter": "「alter」与「transform」意思相近，已判定通过！均表“改变”：change 通用，alter 偏局部改动，transform 偏彻底改变，modify 偏微调修改。",
    "modify": "「modify」与「transform」意思相近，已判定通过！均表“改变”：change 通用，alter 偏局部改动，transform 偏彻底改变，modify 偏微调修改。"
  },
  "modify": {
    "change": "「change」与「modify」意思相近，已判定通过！均表“改变”：change 通用，alter 偏局部改动，transform 偏彻底改变，modify 偏微调修改。",
    "alter": "「alter」与「modify」意思相近，已判定通过！均表“改变”：change 通用，alter 偏局部改动，transform 偏彻底改变，modify 偏微调修改。",
    "transform": "「transform」与「modify」意思相近，已判定通过！均表“改变”：change 通用，alter 偏局部改动，transform 偏彻底改变，modify 偏微调修改。"
  },
  "hurt": {
    "injure": "「injure」与「hurt」意思相近，已判定通过！均表“伤害/损害”：hurt 可指身心疼痛，injure 偏意外身体受伤，harm 偏抽象危害，damage 偏物品损坏。",
    "harm": "「harm」与「hurt」意思相近，已判定通过！均表“伤害/损害”：hurt 可指身心疼痛，injure 偏意外身体受伤，harm 偏抽象危害，damage 偏物品损坏。",
    "damage": "「damage」与「hurt」意思相近，已判定通过！均表“伤害/损害”：hurt 可指身心疼痛，injure 偏意外身体受伤，harm 偏抽象危害，damage 偏物品损坏。"
  },
  "injure": {
    "hurt": "「hurt」与「injure」意思相近，已判定通过！均表“伤害/损害”：hurt 可指身心疼痛，injure 偏意外身体受伤，harm 偏抽象危害，damage 偏物品损坏。",
    "harm": "「harm」与「injure」意思相近，已判定通过！均表“伤害/损害”：hurt 可指身心疼痛，injure 偏意外身体受伤，harm 偏抽象危害，damage 偏物品损坏。",
    "damage": "「damage」与「injure」意思相近，已判定通过！均表“伤害/损害”：hurt 可指身心疼痛，injure 偏意外身体受伤，harm 偏抽象危害，damage 偏物品损坏。"
  },
  "harm": {
    "hurt": "「hurt」与「harm」意思相近，已判定通过！均表“伤害/损害”：hurt 可指身心疼痛，injure 偏意外身体受伤，harm 偏抽象危害，damage 偏物品损坏。",
    "injure": "「injure」与「harm」意思相近，已判定通过！均表“伤害/损害”：hurt 可指身心疼痛，injure 偏意外身体受伤，harm 偏抽象危害，damage 偏物品损坏。",
    "damage": "「damage」与「harm」意思相近，已判定通过！均表“伤害/损害”：hurt 可指身心疼痛，injure 偏意外身体受伤，harm 偏抽象危害，damage 偏物品损坏。"
  },
  "damage": {
    "hurt": "「hurt」与「damage」意思相近，已判定通过！均表“伤害/损害”：hurt 可指身心疼痛，injure 偏意外身体受伤，harm 偏抽象危害，damage 偏物品损坏。",
    "injure": "「injure」与「damage」意思相近，已判定通过！均表“伤害/损害”：hurt 可指身心疼痛，injure 偏意外身体受伤，harm 偏抽象危害，damage 偏物品损坏。",
    "harm": "「harm」与「damage」意思相近，已判定通过！均表“伤害/损害”：hurt 可指身心疼痛，injure 偏意外身体受伤，harm 偏抽象危害，damage 偏物品损坏。"
  },
  "stop": {
    "prevent": "「prevent」与「stop」意思相近，已判定通过！均表“停止/阻止”：stop 通用，prevent 偏事先阻止，cease 偏正式终止。",
    "cease": "「cease」与「stop」意思相近，已判定通过！均表“停止/阻止”：stop 通用，prevent 偏事先阻止，cease 偏正式终止。",
    "halt": "「halt」与「stop」意思相近，已判定通过！均表“停止/阻止”：stop 通用，prevent 偏事先阻止，cease 偏正式终止。"
  },
  "prevent": {
    "stop": "「stop」与「prevent」意思相近，已判定通过！均表“停止/阻止”：stop 通用，prevent 偏事先阻止，cease 偏正式终止。",
    "cease": "「cease」与「prevent」意思相近，已判定通过！均表“停止/阻止”：stop 通用，prevent 偏事先阻止，cease 偏正式终止。",
    "halt": "「halt」与「prevent」意思相近，已判定通过！均表“停止/阻止”：stop 通用，prevent 偏事先阻止，cease 偏正式终止。"
  },
  "cease": {
    "stop": "「stop」与「cease」意思相近，已判定通过！均表“停止/阻止”：stop 通用，prevent 偏事先阻止，cease 偏正式终止。",
    "prevent": "「prevent」与「cease」意思相近，已判定通过！均表“停止/阻止”：stop 通用，prevent 偏事先阻止，cease 偏正式终止。",
    "halt": "「halt」与「cease」意思相近，已判定通过！均表“停止/阻止”：stop 通用，prevent 偏事先阻止，cease 偏正式终止。"
  },
  "halt": {
    "stop": "「stop」与「halt」意思相近，已判定通过！均表“停止/阻止”：stop 通用，prevent 偏事先阻止，cease 偏正式终止。",
    "prevent": "「prevent」与「halt」意思相近，已判定通过！均表“停止/阻止”：stop 通用，prevent 偏事先阻止，cease 偏正式终止。",
    "cease": "「cease」与「halt」意思相近，已判定通过！均表“停止/阻止”：stop 通用，prevent 偏事先阻止，cease 偏正式终止。"
  },
  "try": {
    "attempt": "「attempt」与「try」意思相近，已判定通过！均表“尝试”：try 通用，attempt 偏正式尝试（常指较难之事）。"
  },
  "get": {
    "obtain": "「obtain」与「get」意思相近，已判定通过！均表“获得”：get 口语通用，obtain/acquire 偏经努力正式获得，gain 偏赢得/增加。",
    "gain": "「gain」与「get」意思相近，已判定通过！均表“获得”：get 口语通用，obtain/acquire 偏经努力正式获得，gain 偏赢得/增加。",
    "acquire": "「acquire」与「get」意思相近，已判定通过！均表“获得”：get 口语通用，obtain/acquire 偏经努力正式获得，gain 偏赢得/增加。"
  },
  "obtain": {
    "get": "「get」与「obtain」意思相近，已判定通过！均表“获得”：get 口语通用，obtain/acquire 偏经努力正式获得，gain 偏赢得/增加。",
    "gain": "「gain」与「obtain」意思相近，已判定通过！均表“获得”：get 口语通用，obtain/acquire 偏经努力正式获得，gain 偏赢得/增加。",
    "acquire": "「acquire」与「obtain」意思相近，已判定通过！均表“获得”：get 口语通用，obtain/acquire 偏经努力正式获得，gain 偏赢得/增加。"
  },
  "gain": {
    "get": "「get」与「gain」意思相近，已判定通过！均表“获得”：get 口语通用，obtain/acquire 偏经努力正式获得，gain 偏赢得/增加。",
    "obtain": "「obtain」与「gain」意思相近，已判定通过！均表“获得”：get 口语通用，obtain/acquire 偏经努力正式获得，gain 偏赢得/增加。",
    "acquire": "「acquire」与「gain」意思相近，已判定通过！均表“获得”：get 口语通用，obtain/acquire 偏经努力正式获得，gain 偏赢得/增加。"
  },
  "make": {
    "create": "「create」与「make」意思相近，已判定通过！均表“制造/创造”：make 通用，create 偏独创，produce 偏批量生产/产生。",
    "produce": "「produce」与「make」意思相近，已判定通过！均表“制造/创造”：make 通用，create 偏独创，produce 偏批量生产/产生。"
  },
  "create": {
    "make": "「make」与「create」意思相近，已判定通过！均表“制造/创造”：make 通用，create 偏独创，produce 偏批量生产/产生。",
    "produce": "「produce」与「create」意思相近，已判定通过！均表“制造/创造”：make 通用，create 偏独创，produce 偏批量生产/产生。"
  },
  "produce": {
    "make": "「make」与「produce」意思相近，已判定通过！均表“制造/创造”：make 通用，create 偏独创，produce 偏批量生产/产生。",
    "create": "「create」与「produce」意思相近，已判定通过！均表“制造/创造”：make 通用，create 偏独创，produce 偏批量生产/产生。"
  },
  "use": {
    "employ": "「employ」与「use」意思相近，已判定通过！均表“使用/运用”：use 通用，employ/utilize 偏正式有效利用，apply 偏应用。",
    "utilize": "「utilize」与「use」意思相近，已判定通过！均表“使用/运用”：use 通用，employ/utilize 偏正式有效利用，apply 偏应用。",
    "apply": "「apply」与「use」意思相近，已判定通过！均表“使用/运用”：use 通用，employ/utilize 偏正式有效利用，apply 偏应用。"
  },
  "employ": {
    "use": "「use」与「employ」意思相近，已判定通过！均表“使用/运用”：use 通用，employ/utilize 偏正式有效利用，apply 偏应用。",
    "utilize": "「utilize」与「employ」意思相近，已判定通过！均表“使用/运用”：use 通用，employ/utilize 偏正式有效利用，apply 偏应用。",
    "apply": "「apply」与「employ」意思相近，已判定通过！均表“使用/运用”：use 通用，employ/utilize 偏正式有效利用，apply 偏应用。"
  },
  "utilize": {
    "use": "「use」与「utilize」意思相近，已判定通过！均表“使用/运用”：use 通用，employ/utilize 偏正式有效利用，apply 偏应用。",
    "employ": "「employ」与「utilize」意思相近，已判定通过！均表“使用/运用”：use 通用，employ/utilize 偏正式有效利用，apply 偏应用。",
    "apply": "「apply」与「utilize」意思相近，已判定通过！均表“使用/运用”：use 通用，employ/utilize 偏正式有效利用，apply 偏应用。"
  },
  "apply": {
    "use": "「use」与「apply」意思相近，已判定通过！均表“使用/运用”：use 通用，employ/utilize 偏正式有效利用，apply 偏应用。",
    "employ": "「employ」与「apply」意思相近，已判定通过！均表“使用/运用”：use 通用，employ/utilize 偏正式有效利用，apply 偏应用。",
    "utilize": "「utilize」与「apply」意思相近，已判定通过！均表“使用/运用”：use 通用，employ/utilize 偏正式有效利用，apply 偏应用。"
  },
  "rich": {
    "wealthy": "「wealthy」与「rich」意思相近，已判定通过！均表“富有的”：rich 通用，wealthy 更正式书面。"
  },
  "wealthy": {
    "rich": "「rich」与「wealthy」意思相近，已判定通过！均表“富有的”：rich 通用，wealthy 更正式书面。"
  },
  "hard": {
    "difficult": "「difficult」与「hard」意思相近，已判定通过！均表“困难的”：hard/difficult 通用，tough 偏棘手/艰难。",
    "tough": "「tough」与「hard」意思相近，已判定通过！均表“困难的”：hard/difficult 通用，tough 偏棘手/艰难。"
  },
  "difficult": {
    "hard": "「hard」与「difficult」意思相近，已判定通过！均表“困难的”：hard/difficult 通用，tough 偏棘手/艰难。",
    "tough": "「tough」与「difficult」意思相近，已判定通过！均表“困难的”：hard/difficult 通用，tough 偏棘手/艰难。"
  },
  "tough": {
    "hard": "「hard」与「tough」意思相近，已判定通过！均表“困难的”：hard/difficult 通用，tough 偏棘手/艰难。",
    "difficult": "「difficult」与「tough」意思相近，已判定通过！均表“困难的”：hard/difficult 通用，tough 偏棘手/艰难。"
  },
  "famous": {
    "well-known": "「well-known」与「famous」意思相近，已判定通过！均表“著名的”：famous 通用，well-known 偏广为人知，renowned 偏享有盛誉。",
    "renowned": "「renowned」与「famous」意思相近，已判定通过！均表“著名的”：famous 通用，well-known 偏广为人知，renowned 偏享有盛誉。"
  },
  "well-known": {
    "famous": "「famous」与「well-known」意思相近，已判定通过！均表“著名的”：famous 通用，well-known 偏广为人知，renowned 偏享有盛誉。",
    "renowned": "「renowned」与「well-known」意思相近，已判定通过！均表“著名的”：famous 通用，well-known 偏广为人知，renowned 偏享有盛誉。"
  },
  "renowned": {
    "famous": "「famous」与「renowned」意思相近，已判定通过！均表“著名的”：famous 通用，well-known 偏广为人知，renowned 偏享有盛誉。",
    "well-known": "「well-known」与「renowned」意思相近，已判定通过！均表“著名的”：famous 通用，well-known 偏广为人知，renowned 偏享有盛誉。"
  },
  "clever": {
    "smart": "「smart」与「clever」意思相近，已判定通过！均表“聪明的”：clever/smart 较口语，bright 偏机灵，intelligent 偏智力高。",
    "bright": "「bright」与「clever」意思相近，已判定通过！均表“聪明的”：clever/smart 较口语，bright 偏机灵，intelligent 偏智力高。",
    "intelligent": "「intelligent」与「clever」意思相近，已判定通过！均表“聪明的”：clever/smart 较口语，bright 偏机灵，intelligent 偏智力高。"
  },
  "smart": {
    "clever": "「clever」与「smart」意思相近，已判定通过！均表“聪明的”：clever/smart 较口语，bright 偏机灵，intelligent 偏智力高。",
    "bright": "「bright」与「smart」意思相近，已判定通过！均表“聪明的”：clever/smart 较口语，bright 偏机灵，intelligent 偏智力高。",
    "intelligent": "「intelligent」与「smart」意思相近，已判定通过！均表“聪明的”：clever/smart 较口语，bright 偏机灵，intelligent 偏智力高。"
  },
  "bright": {
    "clever": "「clever」与「bright」意思相近，已判定通过！均表“聪明的”：clever/smart 较口语，bright 偏机灵，intelligent 偏智力高。",
    "smart": "「smart」与「bright」意思相近，已判定通过！均表“聪明的”：clever/smart 较口语，bright 偏机灵，intelligent 偏智力高。",
    "intelligent": "「intelligent」与「bright」意思相近，已判定通过！均表“聪明的”：clever/smart 较口语，bright 偏机灵，intelligent 偏智力高。"
  },
  "intelligent": {
    "clever": "「clever」与「intelligent」意思相近，已判定通过！均表“聪明的”：clever/smart 较口语，bright 偏机灵，intelligent 偏智力高。",
    "smart": "「smart」与「intelligent」意思相近，已判定通过！均表“聪明的”：clever/smart 较口语，bright 偏机灵，intelligent 偏智力高。",
    "bright": "「bright」与「intelligent」意思相近，已判定通过！均表“聪明的”：clever/smart 较口语，bright 偏机灵，intelligent 偏智力高。"
  },
  "quiet": {
    "silent": "「silent」与「quiet」意思相近，已判定通过！均表“安静/平静”：quiet 偏声小安静，silent 偏完全无声，calm 偏情绪/海面平静。",
    "calm": "「calm」与「quiet」意思相近，已判定通过！均表“安静/平静”：quiet 偏声小安静，silent 偏完全无声，calm 偏情绪/海面平静。",
    "peaceful": "「peaceful」与「quiet」意思相近，已判定通过！均表“安静/平静”：quiet 偏声小安静，silent 偏完全无声，calm 偏情绪/海面平静。"
  },
  "silent": {
    "quiet": "「quiet」与「silent」意思相近，已判定通过！均表“安静/平静”：quiet 偏声小安静，silent 偏完全无声，calm 偏情绪/海面平静。",
    "calm": "「calm」与「silent」意思相近，已判定通过！均表“安静/平静”：quiet 偏声小安静，silent 偏完全无声，calm 偏情绪/海面平静。",
    "peaceful": "「peaceful」与「silent」意思相近，已判定通过！均表“安静/平静”：quiet 偏声小安静，silent 偏完全无声，calm 偏情绪/海面平静。"
  },
  "calm": {
    "quiet": "「quiet」与「calm」意思相近，已判定通过！均表“安静/平静”：quiet 偏声小安静，silent 偏完全无声，calm 偏情绪/海面平静。",
    "silent": "「silent」与「calm」意思相近，已判定通过！均表“安静/平静”：quiet 偏声小安静，silent 偏完全无声，calm 偏情绪/海面平静。",
    "peaceful": "「peaceful」与「calm」意思相近，已判定通过！均表“安静/平静”：quiet 偏声小安静，silent 偏完全无声，calm 偏情绪/海面平静。"
  },
  "peaceful": {
    "quiet": "「quiet」与「peaceful」意思相近，已判定通过！均表“安静/平静”：quiet 偏声小安静，silent 偏完全无声，calm 偏情绪/海面平静。",
    "silent": "「silent」与「peaceful」意思相近，已判定通过！均表“安静/平静”：quiet 偏声小安静，silent 偏完全无声，calm 偏情绪/海面平静。",
    "calm": "「calm」与「peaceful」意思相近，已判定通过！均表“安静/平静”：quiet 偏声小安静，silent 偏完全无声，calm 偏情绪/海面平静。"
  },
  "certain": {
    "sure": "「sure」与「certain」意思相近，已判定通过！均表“确定的”：sure 较口语，certain 更正式，definite 偏明确无误。",
    "definite": "「definite」与「certain」意思相近，已判定通过！均表“确定的”：sure 较口语，certain 更正式，definite 偏明确无误。"
  },
  "sure": {
    "certain": "「certain」与「sure」意思相近，已判定通过！均表“确定的”：sure 较口语，certain 更正式，definite 偏明确无误。",
    "definite": "「definite」与「sure」意思相近，已判定通过！均表“确定的”：sure 较口语，certain 更正式，definite 偏明确无误。"
  },
  "definite": {
    "certain": "「certain」与「definite」意思相近，已判定通过！均表“确定的”：sure 较口语，certain 更正式，definite 偏明确无误。",
    "sure": "「sure」与「definite」意思相近，已判定通过！均表“确定的”：sure 较口语，certain 更正式，definite 偏明确无误。"
  },
  "possible": {
    "likely": "「likely」与「possible」意思相近，已判定通过！均表“可能的”：possible 偏客观可能，likely/probable 偏可能性较大。",
    "probable": "「probable」与「possible」意思相近，已判定通过！均表“可能的”：possible 偏客观可能，likely/probable 偏可能性较大。"
  },
  "likely": {
    "possible": "「possible」与「likely」意思相近，已判定通过！均表“可能的”：possible 偏客观可能，likely/probable 偏可能性较大。",
    "probable": "「probable」与「likely」意思相近，已判定通过！均表“可能的”：possible 偏客观可能，likely/probable 偏可能性较大。"
  },
  "probable": {
    "possible": "「possible」与「probable」意思相近，已判定通过！均表“可能的”：possible 偏客观可能，likely/probable 偏可能性较大。",
    "likely": "「likely」与「probable」意思相近，已判定通过！均表“可能的”：possible 偏客观可能，likely/probable 偏可能性较大。"
  },
  "common": {
    "ordinary": "「ordinary」与「common」意思相近，已判定通过！均表“普通/常见”：common 偏常见，ordinary 偏平凡普通，usual 偏惯常，normal 偏正常。",
    "usual": "「usual」与「common」意思相近，已判定通过！均表“普通/常见”：common 偏常见，ordinary 偏平凡普通，usual 偏惯常，normal 偏正常。",
    "normal": "「normal」与「common」意思相近，已判定通过！均表“普通/常见”：common 偏常见，ordinary 偏平凡普通，usual 偏惯常，normal 偏正常。"
  },
  "ordinary": {
    "common": "「common」与「ordinary」意思相近，已判定通过！均表“普通/常见”：common 偏常见，ordinary 偏平凡普通，usual 偏惯常，normal 偏正常。",
    "usual": "「usual」与「ordinary」意思相近，已判定通过！均表“普通/常见”：common 偏常见，ordinary 偏平凡普通，usual 偏惯常，normal 偏正常。",
    "normal": "「normal」与「ordinary」意思相近，已判定通过！均表“普通/常见”：common 偏常见，ordinary 偏平凡普通，usual 偏惯常，normal 偏正常。"
  },
  "usual": {
    "common": "「common」与「usual」意思相近，已判定通过！均表“普通/常见”：common 偏常见，ordinary 偏平凡普通，usual 偏惯常，normal 偏正常。",
    "ordinary": "「ordinary」与「usual」意思相近，已判定通过！均表“普通/常见”：common 偏常见，ordinary 偏平凡普通，usual 偏惯常，normal 偏正常。",
    "normal": "「normal」与「usual」意思相近，已判定通过！均表“普通/常见”：common 偏常见，ordinary 偏平凡普通，usual 偏惯常，normal 偏正常。"
  },
  "normal": {
    "common": "「common」与「normal」意思相近，已判定通过！均表“普通/常见”：common 偏常见，ordinary 偏平凡普通，usual 偏惯常，normal 偏正常。",
    "ordinary": "「ordinary」与「normal」意思相近，已判定通过！均表“普通/常见”：common 偏常见，ordinary 偏平凡普通，usual 偏惯常，normal 偏正常。",
    "usual": "「usual」与「normal」意思相近，已判定通过！均表“普通/常见”：common 偏常见，ordinary 偏平凡普通，usual 偏惯常，normal 偏正常。"
  },
  "special": {
    "unique": "「unique」与「special」意思相近，已判定通过！均表“特别/独特”：special 通用，unique 强调独一无二，particular 偏特定的。",
    "particular": "「particular」与「special」意思相近，已判定通过！均表“特别/独特”：special 通用，unique 强调独一无二，particular 偏特定的。"
  },
  "unique": {
    "special": "「special」与「unique」意思相近，已判定通过！均表“特别/独特”：special 通用，unique 强调独一无二，particular 偏特定的。",
    "particular": "「particular」与「unique」意思相近，已判定通过！均表“特别/独特”：special 通用，unique 强调独一无二，particular 偏特定的。"
  },
  "particular": {
    "special": "「special」与「particular」意思相近，已判定通过！均表“特别/独特”：special 通用，unique 强调独一无二，particular 偏特定的。",
    "unique": "「unique」与「particular」意思相近，已判定通过！均表“特别/独特”：special 通用，unique 强调独一无二，particular 偏特定的。"
  },
  "happy": {
    "glad": "「glad」与「happy」意思相近，已判定通过！均表“开心/高兴”：happy 通用，glad 多作表语，delighted 偏非常欣喜。",
    "joyful": "「joyful」与「happy」意思相近，已判定通过！均表“开心/高兴”：happy 通用，glad 多作表语，delighted 偏非常欣喜。",
    "cheerful": "「cheerful」与「happy」意思相近，已判定通过！均表“开心/高兴”：happy 通用，glad 多作表语，delighted 偏非常欣喜。",
    "delighted": "「delighted」与「happy」意思相近，已判定通过！均表“开心/高兴”：happy 通用，glad 多作表语，delighted 偏非常欣喜。"
  },
  "glad": {
    "happy": "「happy」与「glad」意思相近，已判定通过！均表“开心/高兴”：happy 通用，glad 多作表语，delighted 偏非常欣喜。",
    "joyful": "「joyful」与「glad」意思相近，已判定通过！均表“开心/高兴”：happy 通用，glad 多作表语，delighted 偏非常欣喜。",
    "cheerful": "「cheerful」与「glad」意思相近，已判定通过！均表“开心/高兴”：happy 通用，glad 多作表语，delighted 偏非常欣喜。",
    "delighted": "「delighted」与「glad」意思相近，已判定通过！均表“开心/高兴”：happy 通用，glad 多作表语，delighted 偏非常欣喜。"
  },
  "joyful": {
    "happy": "「happy」与「joyful」意思相近，已判定通过！均表“开心/高兴”：happy 通用，glad 多作表语，delighted 偏非常欣喜。",
    "glad": "「glad」与「joyful」意思相近，已判定通过！均表“开心/高兴”：happy 通用，glad 多作表语，delighted 偏非常欣喜。",
    "cheerful": "「cheerful」与「joyful」意思相近，已判定通过！均表“开心/高兴”：happy 通用，glad 多作表语，delighted 偏非常欣喜。",
    "delighted": "「delighted」与「joyful」意思相近，已判定通过！均表“开心/高兴”：happy 通用，glad 多作表语，delighted 偏非常欣喜。"
  },
  "cheerful": {
    "happy": "「happy」与「cheerful」意思相近，已判定通过！均表“开心/高兴”：happy 通用，glad 多作表语，delighted 偏非常欣喜。",
    "glad": "「glad」与「cheerful」意思相近，已判定通过！均表“开心/高兴”：happy 通用，glad 多作表语，delighted 偏非常欣喜。",
    "joyful": "「joyful」与「cheerful」意思相近，已判定通过！均表“开心/高兴”：happy 通用，glad 多作表语，delighted 偏非常欣喜。",
    "delighted": "「delighted」与「cheerful」意思相近，已判定通过！均表“开心/高兴”：happy 通用，glad 多作表语，delighted 偏非常欣喜。"
  },
  "delighted": {
    "happy": "「happy」与「delighted」意思相近，已判定通过！均表“开心/高兴”：happy 通用，glad 多作表语，delighted 偏非常欣喜。",
    "glad": "「glad」与「delighted」意思相近，已判定通过！均表“开心/高兴”：happy 通用，glad 多作表语，delighted 偏非常欣喜。",
    "joyful": "「joyful」与「delighted」意思相近，已判定通过！均表“开心/高兴”：happy 通用，glad 多作表语，delighted 偏非常欣喜。",
    "cheerful": "「cheerful」与「delighted」意思相近，已判定通过！均表“开心/高兴”：happy 通用，glad 多作表语，delighted 偏非常欣喜。"
  },
  "sad": {
    "unhappy": "「unhappy」与「sad」意思相近，已判定通过！均表“难过/沮丧”：sad 通用，upset 偏心烦难过，depressed 偏情绪低落。",
    "upset": "「upset」与「sad」意思相近，已判定通过！均表“难过/沮丧”：sad 通用，upset 偏心烦难过，depressed 偏情绪低落。",
    "depressed": "「depressed」与「sad」意思相近，已判定通过！均表“难过/沮丧”：sad 通用，upset 偏心烦难过，depressed 偏情绪低落。"
  },
  "unhappy": {
    "sad": "「sad」与「unhappy」意思相近，已判定通过！均表“难过/沮丧”：sad 通用，upset 偏心烦难过，depressed 偏情绪低落。",
    "upset": "「upset」与「unhappy」意思相近，已判定通过！均表“难过/沮丧”：sad 通用，upset 偏心烦难过，depressed 偏情绪低落。",
    "depressed": "「depressed」与「unhappy」意思相近，已判定通过！均表“难过/沮丧”：sad 通用，upset 偏心烦难过，depressed 偏情绪低落。"
  },
  "upset": {
    "sad": "「sad」与「upset」意思相近，已判定通过！均表“难过/沮丧”：sad 通用，upset 偏心烦难过，depressed 偏情绪低落。",
    "unhappy": "「unhappy」与「upset」意思相近，已判定通过！均表“难过/沮丧”：sad 通用，upset 偏心烦难过，depressed 偏情绪低落。",
    "depressed": "「depressed」与「upset」意思相近，已判定通过！均表“难过/沮丧”：sad 通用，upset 偏心烦难过，depressed 偏情绪低落。"
  },
  "depressed": {
    "sad": "「sad」与「depressed」意思相近，已判定通过！均表“难过/沮丧”：sad 通用，upset 偏心烦难过，depressed 偏情绪低落。",
    "unhappy": "「unhappy」与「depressed」意思相近，已判定通过！均表“难过/沮丧”：sad 通用，upset 偏心烦难过，depressed 偏情绪低落。",
    "upset": "「upset」与「depressed」意思相近，已判定通过！均表“难过/沮丧”：sad 通用，upset 偏心烦难过，depressed 偏情绪低落。"
  },
  "angry": {
    "mad": "「mad」与「angry」意思相近，已判定通过！均表“生气/恼怒”：angry 通用，annoyed 偏轻微恼火，furious 偏暴怒。",
    "annoyed": "「annoyed」与「angry」意思相近，已判定通过！均表“生气/恼怒”：angry 通用，annoyed 偏轻微恼火，furious 偏暴怒。",
    "furious": "「furious」与「angry」意思相近，已判定通过！均表“生气/恼怒”：angry 通用，annoyed 偏轻微恼火，furious 偏暴怒。"
  },
  "mad": {
    "angry": "「angry」与「mad」意思相近，已判定通过！均表“生气/恼怒”：angry 通用，annoyed 偏轻微恼火，furious 偏暴怒。",
    "annoyed": "「annoyed」与「mad」意思相近，已判定通过！均表“生气/恼怒”：angry 通用，annoyed 偏轻微恼火，furious 偏暴怒。",
    "furious": "「furious」与「mad」意思相近，已判定通过！均表“生气/恼怒”：angry 通用，annoyed 偏轻微恼火，furious 偏暴怒。"
  },
  "annoyed": {
    "angry": "「angry」与「annoyed」意思相近，已判定通过！均表“生气/恼怒”：angry 通用，annoyed 偏轻微恼火，furious 偏暴怒。",
    "mad": "「mad」与「annoyed」意思相近，已判定通过！均表“生气/恼怒”：angry 通用，annoyed 偏轻微恼火，furious 偏暴怒。",
    "furious": "「furious」与「annoyed」意思相近，已判定通过！均表“生气/恼怒”：angry 通用，annoyed 偏轻微恼火，furious 偏暴怒。"
  },
  "furious": {
    "angry": "「angry」与「furious」意思相近，已判定通过！均表“生气/恼怒”：angry 通用，annoyed 偏轻微恼火，furious 偏暴怒。",
    "mad": "「mad」与「furious」意思相近，已判定通过！均表“生气/恼怒”：angry 通用，annoyed 偏轻微恼火，furious 偏暴怒。",
    "annoyed": "「annoyed」与「furious」意思相近，已判定通过！均表“生气/恼怒”：angry 通用，annoyed 偏轻微恼火，furious 偏暴怒。"
  },
  "afraid": {
    "scared": "「scared」与「afraid」意思相近，已判定通过！均表“害怕”：afraid 多作表语，scared 较口语，frightened 偏受惊吓。",
    "frightened": "「frightened」与「afraid」意思相近，已判定通过！均表“害怕”：afraid 多作表语，scared 较口语，frightened 偏受惊吓。",
    "terrified": "「terrified」与「afraid」意思相近，已判定通过！均表“害怕”：afraid 多作表语，scared 较口语，frightened 偏受惊吓。"
  },
  "scared": {
    "afraid": "「afraid」与「scared」意思相近，已判定通过！均表“害怕”：afraid 多作表语，scared 较口语，frightened 偏受惊吓。",
    "frightened": "「frightened」与「scared」意思相近，已判定通过！均表“害怕”：afraid 多作表语，scared 较口语，frightened 偏受惊吓。",
    "terrified": "「terrified」与「scared」意思相近，已判定通过！均表“害怕”：afraid 多作表语，scared 较口语，frightened 偏受惊吓。"
  },
  "frightened": {
    "afraid": "「afraid」与「frightened」意思相近，已判定通过！均表“害怕”：afraid 多作表语，scared 较口语，frightened 偏受惊吓。",
    "scared": "「scared」与「frightened」意思相近，已判定通过！均表“害怕”：afraid 多作表语，scared 较口语，frightened 偏受惊吓。",
    "terrified": "「terrified」与「frightened」意思相近，已判定通过！均表“害怕”：afraid 多作表语，scared 较口语，frightened 偏受惊吓。"
  },
  "terrified": {
    "afraid": "「afraid」与「terrified」意思相近，已判定通过！均表“害怕”：afraid 多作表语，scared 较口语，frightened 偏受惊吓。",
    "scared": "「scared」与「terrified」意思相近，已判定通过！均表“害怕”：afraid 多作表语，scared 较口语，frightened 偏受惊吓。",
    "frightened": "「frightened」与「terrified」意思相近，已判定通过！均表“害怕”：afraid 多作表语，scared 较口语，frightened 偏受惊吓。"
  },
  "tired": {
    "exhausted": "「exhausted」与「tired」意思相近，已判定通过！均表“疲惫的”：tired 通用，exhausted 偏筋疲力尽。",
    "weary": "「weary」与「tired」意思相近，已判定通过！均表“疲惫的”：tired 通用，exhausted 偏筋疲力尽。"
  },
  "exhausted": {
    "tired": "「tired」与「exhausted」意思相近，已判定通过！均表“疲惫的”：tired 通用，exhausted 偏筋疲力尽。",
    "weary": "「weary」与「exhausted」意思相近，已判定通过！均表“疲惫的”：tired 通用，exhausted 偏筋疲力尽。"
  },
  "weary": {
    "tired": "「tired」与「weary」意思相近，已判定通过！均表“疲惫的”：tired 通用，exhausted 偏筋疲力尽。",
    "exhausted": "「exhausted」与「weary」意思相近，已判定通过！均表“疲惫的”：tired 通用，exhausted 偏筋疲力尽。"
  },
  "important": {
    "significant": "「significant」与「important」意思相近，已判定通过！均表“重要/关键”：important 通用，significant 偏显著重大，vital/crucial/essential 强调至关重要不可或缺。",
    "vital": "「vital」与「important」意思相近，已判定通过！均表“重要/关键”：important 通用，significant 偏显著重大，vital/crucial/essential 强调至关重要不可或缺。",
    "crucial": "「crucial」与「important」意思相近，已判定通过！均表“重要/关键”：important 通用，significant 偏显著重大，vital/crucial/essential 强调至关重要不可或缺。",
    "essential": "「essential」与「important」意思相近，已判定通过！均表“重要/关键”：important 通用，significant 偏显著重大，vital/crucial/essential 强调至关重要不可或缺。",
    "major": "「major」与「important」意思相近，已判定通过！均表“重要/关键”：important 通用，significant 偏显著重大，vital/crucial/essential 强调至关重要不可或缺。"
  },
  "crucial": {
    "important": "「important」与「crucial」意思相近，已判定通过！均表“重要/关键”：important 通用，significant 偏显著重大，vital/crucial/essential 强调至关重要不可或缺。",
    "significant": "「significant」与「crucial」意思相近，已判定通过！均表“重要/关键”：important 通用，significant 偏显著重大，vital/crucial/essential 强调至关重要不可或缺。",
    "vital": "「vital」与「crucial」意思相近，已判定通过！均表“重要/关键”：important 通用，significant 偏显著重大，vital/crucial/essential 强调至关重要不可或缺。",
    "essential": "「essential」与「crucial」意思相近，已判定通过！均表“重要/关键”：important 通用，significant 偏显著重大，vital/crucial/essential 强调至关重要不可或缺。",
    "major": "「major」与「crucial」意思相近，已判定通过！均表“重要/关键”：important 通用，significant 偏显著重大，vital/crucial/essential 强调至关重要不可或缺。"
  },
  "essential": {
    "important": "「important」与「essential」意思相近，已判定通过！均表“重要/关键”：important 通用，significant 偏显著重大，vital/crucial/essential 强调至关重要不可或缺。",
    "significant": "「significant」与「essential」意思相近，已判定通过！均表“重要/关键”：important 通用，significant 偏显著重大，vital/crucial/essential 强调至关重要不可或缺。",
    "vital": "「vital」与「essential」意思相近，已判定通过！均表“重要/关键”：important 通用，significant 偏显著重大，vital/crucial/essential 强调至关重要不可或缺。",
    "crucial": "「crucial」与「essential」意思相近，已判定通过！均表“重要/关键”：important 通用，significant 偏显著重大，vital/crucial/essential 强调至关重要不可或缺。",
    "major": "「major」与「essential」意思相近，已判定通过！均表“重要/关键”：important 通用，significant 偏显著重大，vital/crucial/essential 强调至关重要不可或缺。"
  },
  "major": {
    "important": "「important」与「major」意思相近，已判定通过！均表“重要/关键”：important 通用，significant 偏显著重大，vital/crucial/essential 强调至关重要不可或缺。",
    "significant": "「significant」与「major」意思相近，已判定通过！均表“重要/关键”：important 通用，significant 偏显著重大，vital/crucial/essential 强调至关重要不可或缺。",
    "vital": "「vital」与「major」意思相近，已判定通过！均表“重要/关键”：important 通用，significant 偏显著重大，vital/crucial/essential 强调至关重要不可或缺。",
    "crucial": "「crucial」与「major」意思相近，已判定通过！均表“重要/关键”：important 通用，significant 偏显著重大，vital/crucial/essential 强调至关重要不可或缺。",
    "essential": "「essential」与「major」意思相近，已判定通过！均表“重要/关键”：important 通用，significant 偏显著重大，vital/crucial/essential 强调至关重要不可或缺。"
  },
  "adequate": {
    "enough": "「enough」与「adequate」意思相近，已判定通过！均表“足够的”：enough 通用，sufficient 偏正式充分，adequate 偏刚好够用。",
    "sufficient": "「sufficient」与「adequate」意思相近，已判定通过！均表“足够的”：enough 通用，sufficient 偏正式充分，adequate 偏刚好够用。"
  },
  "see": {
    "watch": "「watch」与「see」意思相近，已判定通过！均表“看/注意到”：see 强调看见结果，watch 偏专注观看，observe 偏仔细观察，notice 偏无意注意到。",
    "observe": "「observe」与「see」意思相近，已判定通过！均表“看/注意到”：see 强调看见结果，watch 偏专注观看，observe 偏仔细观察，notice 偏无意注意到。",
    "notice": "「notice」与「see」意思相近，已判定通过！均表“看/注意到”：see 强调看见结果，watch 偏专注观看，observe 偏仔细观察，notice 偏无意注意到。"
  },
  "watch": {
    "see": "「see」与「watch」意思相近，已判定通过！均表“看/注意到”：see 强调看见结果，watch 偏专注观看，observe 偏仔细观察，notice 偏无意注意到。",
    "observe": "「observe」与「watch」意思相近，已判定通过！均表“看/注意到”：see 强调看见结果，watch 偏专注观看，observe 偏仔细观察，notice 偏无意注意到。",
    "notice": "「notice」与「watch」意思相近，已判定通过！均表“看/注意到”：see 强调看见结果，watch 偏专注观看，observe 偏仔细观察，notice 偏无意注意到。"
  },
  "observe": {
    "see": "「see」与「observe」意思相近，已判定通过！均表“看/注意到”：see 强调看见结果，watch 偏专注观看，observe 偏仔细观察，notice 偏无意注意到。",
    "watch": "「watch」与「observe」意思相近，已判定通过！均表“看/注意到”：see 强调看见结果，watch 偏专注观看，observe 偏仔细观察，notice 偏无意注意到。",
    "notice": "「notice」与「observe」意思相近，已判定通过！均表“看/注意到”：see 强调看见结果，watch 偏专注观看，observe 偏仔细观察，notice 偏无意注意到。"
  },
  "notice": {
    "see": "「see」与「notice」意思相近，已判定通过！均表“看/注意到”：see 强调看见结果，watch 偏专注观看，observe 偏仔细观察，notice 偏无意注意到。",
    "watch": "「watch」与「notice」意思相近，已判定通过！均表“看/注意到”：see 强调看见结果，watch 偏专注观看，observe 偏仔细观察，notice 偏无意注意到。",
    "observe": "「observe」与「notice」意思相近，已判定通过！均表“看/注意到”：see 强调看见结果，watch 偏专注观看，observe 偏仔细观察，notice 偏无意注意到。"
  },
  "need": {
    "require": "「require」与「need」意思相近，已判定通过！均表“需要/要求”：need 通用，require 偏正式规定需要，demand 偏强烈要求。",
    "demand": "「demand」与「need」意思相近，已判定通过！均表“需要/要求”：need 通用，require 偏正式规定需要，demand 偏强烈要求。"
  },
  "demand": {
    "need": "「need」与「demand」意思相近，已判定通过！均表“需要/要求”：need 通用，require 偏正式规定需要，demand 偏强烈要求。",
    "require": "「require」与「demand」意思相近，已判定通过！均表“需要/要求”：need 通用，require 偏正式规定需要，demand 偏强烈要求。"
  },
  "show": {
    "display": "「display」与「show」意思相近，已判定通过！均表“展示/表明”：show 通用，display 偏陈列展示，demonstrate 偏论证演示，reveal 偏揭示。",
    "demonstrate": "「demonstrate」与「show」意思相近，已判定通过！均表“展示/表明”：show 通用，display 偏陈列展示，demonstrate 偏论证演示，reveal 偏揭示。",
    "reveal": "「reveal」与「show」意思相近，已判定通过！均表“展示/表明”：show 通用，display 偏陈列展示，demonstrate 偏论证演示，reveal 偏揭示。",
    "indicate": "「indicate」与「show」意思相近，已判定通过！均表“展示/表明”：show 通用，display 偏陈列展示，demonstrate 偏论证演示，reveal 偏揭示。"
  },
  "display": {
    "show": "「show」与「display」意思相近，已判定通过！均表“展示/表明”：show 通用，display 偏陈列展示，demonstrate 偏论证演示，reveal 偏揭示。",
    "demonstrate": "「demonstrate」与「display」意思相近，已判定通过！均表“展示/表明”：show 通用，display 偏陈列展示，demonstrate 偏论证演示，reveal 偏揭示。",
    "reveal": "「reveal」与「display」意思相近，已判定通过！均表“展示/表明”：show 通用，display 偏陈列展示，demonstrate 偏论证演示，reveal 偏揭示。",
    "indicate": "「indicate」与「display」意思相近，已判定通过！均表“展示/表明”：show 通用，display 偏陈列展示，demonstrate 偏论证演示，reveal 偏揭示。"
  },
  "demonstrate": {
    "show": "「show」与「demonstrate」意思相近，已判定通过！均表“展示/表明”：show 通用，display 偏陈列展示，demonstrate 偏论证演示，reveal 偏揭示。",
    "display": "「display」与「demonstrate」意思相近，已判定通过！均表“展示/表明”：show 通用，display 偏陈列展示，demonstrate 偏论证演示，reveal 偏揭示。",
    "reveal": "「reveal」与「demonstrate」意思相近，已判定通过！均表“展示/表明”：show 通用，display 偏陈列展示，demonstrate 偏论证演示，reveal 偏揭示。",
    "indicate": "「indicate」与「demonstrate」意思相近，已判定通过！均表“展示/表明”：show 通用，display 偏陈列展示，demonstrate 偏论证演示，reveal 偏揭示。"
  },
  "indicate": {
    "show": "「show」与「indicate」意思相近，已判定通过！均表“展示/表明”：show 通用，display 偏陈列展示，demonstrate 偏论证演示，reveal 偏揭示。",
    "display": "「display」与「indicate」意思相近，已判定通过！均表“展示/表明”：show 通用，display 偏陈列展示，demonstrate 偏论证演示，reveal 偏揭示。",
    "demonstrate": "「demonstrate」与「indicate」意思相近，已判定通过！均表“展示/表明”：show 通用，display 偏陈列展示，demonstrate 偏论证演示，reveal 偏揭示。",
    "reveal": "「reveal」与「indicate」意思相近，已判定通过！均表“展示/表明”：show 通用，display 偏陈列展示，demonstrate 偏论证演示，reveal 偏揭示。"
  }
};
