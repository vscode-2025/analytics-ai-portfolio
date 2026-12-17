export type Language = "en" | "zh";

const chinese: Record<string, string> = {
  "Engineering portfolio": "工程作品集",
  Overview: "总览",
  "Career Timeline": "职业历程",
  "Project Portfolio": "项目作品集",
  "Technical Capabilities": "技术能力",
  "Development Log": "开发日志",
  "Use light theme": "切换浅色主题",
  "Use dark theme": "切换深色主题",
  "Open navigation": "打开导航",
  "Close navigation": "关闭导航",
  "Privacy-first · Evidence-based · No personal identifiers":
    "隐私优先 · 证据为本 · 不含个人身份信息",
  "Analytics engineering · Applied AI": "数据分析工程 · 应用人工智能",
  "Turning Complex Data into": "将复杂数据转化为",
  "Intelligent Decisions": "明智决策",
  "Building scalable data pipelines, predictive analytics solutions, and AI-powered decision-support applications.":
    "构建可扩展的数据管道、预测分析方案和人工智能决策支持应用。",
  "Explore project portfolio": "浏览项目作品集",
  "Review capabilities": "查看技术能力",
  "Portfolio registry": "作品集项目总览",
  "Documented projects": "已记录项目",
  "Codebases reviewed": "已审查代码库",
  "Approved public links": "已批准的公开链接",
  "Data Engineering": "数据工程",
  "Applied Machine Learning": "应用机器学习",
  "Business Intelligence": "商业智能",
  "Operations Analytics": "运营分析",
  "Generative AI": "生成式人工智能",
  "Product Development": "产品开发",
  "Selected work": "精选项目",
  "Featured technical projects": "精选技术项目",
  "View registry": "查看项目总览",
  "Publication control:": "发布控制：",
  "This portfolio intentionally excludes personal identity, employer, education, and contact details. Repository links remain withheld until their public metadata and contents pass privacy review.":
    "本作品集有意不包含个人身份、雇主、教育背景及联系方式。在公开元数据和内容通过隐私审查前，仓库链接将继续隐藏。",
  "Phase 01": "阶段 01",
  "Phase 02": "阶段 02",
  "Phase 03": "阶段 03",
  "Phase 04": "阶段 04",
  "Phase 05": "阶段 05",
  "Phase 06": "阶段 06",
  "Statistical and Quantitative Foundations": "统计学与定量分析基础",
  "Enterprise Data Engineering": "企业数据工程",
  "Production Analytics and System Integration": "生产分析与系统集成",
  "Machine Learning and Decision Science": "机器学习与决策科学",
  "Applied AI and Analytics Product Development": "应用人工智能与分析产品开发",
  "Current Technical Focus": "当前技术重点",
  "A capability-focused progression with no inferred employers, institutions, or dates. Expand each phase to review methods, outputs, and available evidence.":
    "以能力发展为主线，不推测雇主、机构或日期。展开各阶段可查看方法、产出及现有证据。",
  "Developed foundations in statistics, mathematical modelling, regression analysis, economics, and quantitative problem-solving.":
    "建立了统计学、数学建模、回归分析、经济学和定量问题求解方面的基础。",
  "Worked with enterprise data pipelines, automated reporting, SQL, SAS, ETL workflows, data transformation, and validation.":
    "参与企业数据管道、自动化报告、SQL、SAS、ETL 工作流、数据转换与验证。",
  "Expanded into production data systems, financial analytics, reconciliation, root-cause analysis, reporting automation, and cross-system integration.":
    "工作范围扩展至生产数据系统、财务分析、对账、根因分析、报告自动化和跨系统集成。",
  "Developed expertise in predictive modelling, time-series forecasting, classification, explainable AI, optimization, and operational analytics.":
    "逐步掌握预测建模、时间序列预测、分类、可解释人工智能、优化和运营分析。",
  "Built interactive analytics applications, conversational AI systems, forecasting dashboards, and decision-support tools.":
    "构建了交互式分析应用、对话式人工智能系统、预测仪表板和决策支持工具。",
  "Integrating engineering, machine learning, AI agents, and business decision-making into reproducible end-to-end solutions.":
    "将工程、机器学习、人工智能代理与业务决策整合为可复现的端到端解决方案。",
  "Translate ambiguous questions into measurable analytical problems":
    "将模糊问题转化为可衡量的分析问题",
  "Reason about uncertainty and relationships in data": "分析数据中的不确定性及变量关系",
  "Statistical reasoning": "统计推理",
  "Regression analysis": "回归分析",
  "Mathematical modelling": "数学建模",
  "Quantitative problem decomposition": "定量问题拆解",
  "Analytical models and structured quantitative assessments": "分析模型与结构化定量评估",
  "Statistical methods": "统计方法",
  "Prepare reliable data for recurring analysis": "为周期性分析准备可靠数据",
  "Reduce manual reporting steps": "减少手动报告环节",
  "Validate transformations across workflow stages": "验证工作流各阶段的数据转换",
  "ETL design": "ETL 设计",
  "SQL querying": "SQL 查询",
  "Data validation": "数据验证",
  "Reporting automation": "报告自动化",
  "Data pipelines": "数据管道",
  "Validated transformations": "经过验证的数据转换",
  "Automated reporting workflows": "自动化报告工作流",
  "Reconcile outputs across systems": "核对不同系统间的输出",
  "Investigate data quality exceptions": "调查数据质量异常",
  "Connect operational reporting workflows": "打通运营报告工作流",
  "Root-cause analysis": "根因分析",
  Reconciliation: "对账",
  "System integration": "系统集成",
  "Production reporting": "生产报告",
  "Reporting systems": "报告系统",
  "Estimate future conditions": "估计未来情况",
  "Classify operational outcomes": "对运营结果进行分类",
  "Make analytical outputs interpretable for decisions": "让分析结果易于理解并支持决策",
  "Predictive modelling": "预测建模",
  "Time-series forecasting": "时间序列预测",
  Classification: "分类",
  Explainability: "可解释性",
  Optimization: "优化",
  "Forecasting workflows": "预测工作流",
  "Decision models": "决策模型",
  "Explainable analytical outputs": "可解释的分析结果",
  "Time-series methods": "时间序列方法",
  "Turn analytical methods into usable interfaces": "将分析方法转化为易用界面",
  "Support multi-step analytical and conversational workflows": "支持多步骤分析与对话工作流",
  "Communicate model limitations": "清楚说明模型的局限性",
  "Interactive application development": "交互式应用开发",
  "RAG architecture": "检索增强生成（RAG）架构",
  "Conversational workflows": "对话工作流",
  "Dashboard design": "仪表板设计",
  "Streamlit applications": "Streamlit 应用",
  "Interactive maps": "交互式地图",
  "Conversational support prototype": "对话式支持原型",
  "Decision-support interfaces": "决策支持界面",
  "End-to-end solution design": "端到端方案设计",
  Testing: "测试",
  "Privacy review": "隐私审查",
  "Structured technical documentation": "结构化技术文档",
  "Reproducible portfolio applications": "可复现的作品集应用",
  "Evidence-based capability mapping": "基于证据的能力映射",
  "Auditable development records": "可审计的开发记录",
  "Related portfolio projects": "相关作品集项目",
  "Problems addressed": "解决的问题",
  "Methods developed": "采用的方法",
  "Deliverables and outcomes": "交付成果",
  "Relevant technologies": "相关技术",
  "No mapped project evidence": "暂无关联项目证据",
  Evidence: "证据",
  "Evidence link pending approval": "证据链接待批准",
  "Portfolio system": "作品集系统",
  Architecture: "架构",
  Repository: "代码仓库",
  "A centralized registry generated from structured project data. Publication controls prevent unreviewed repositories from being presented as publicly approved evidence.":
    "由结构化项目数据生成的集中式项目目录。发布控制可避免将未经审查的仓库作为已获准公开的证据展示。",
  All: "全部",
  "Machine Learning": "机器学习",
  "Operations Research": "运筹学",
  "Geospatial Analytics": "地理空间分析",
  "Search registry": "搜索项目",
  "Showing {count} of {total} projects": "显示 {total} 个项目中的 {count} 个",
  "Code reviewed": "代码已审查",
  "Evidence pending": "证据待补充",
  "Problem statement": "问题说明",
  "Solution architecture": "解决方案架构",
  "Data & privacy": "数据与隐私",
  "Implemented features": "已实现功能",
  "Technical challenges": "技术挑战",
  "Lessons learned": "经验总结",
  "Technical stack": "技术栈",
  "Future improvements": "后续改进",
  Publication: "发布状态",
  "Open repository": "打开代码仓库",
  "Link withheld": "链接暂不公开",
  "Audit note:": "审查备注：",
  "No projects match the selected filters.": "没有符合所选筛选条件的项目。",
  "An evidence-based matrix that separates reviewed implementation from exploration and claims awaiting public evidence.":
    "基于证据的能力矩阵，区分已审查的实现、探索中的内容，以及等待公开证据支持的声明。",
  "Programming and Query Languages": "编程与查询语言",
  "Machine Learning and Statistics": "机器学习与统计学",
  "Software Engineering and Deployment": "软件工程与部署",
  capabilities: "项能力",
  Capability: "能力",
  "Evidence state": "证据状态",
  "Associated projects": "关联项目",
  "Supporting evidence": "支持证据",
  Implemented: "已实现",
  Exploring: "探索中",
  "No public artifact": "暂无公开成果",
  "An inventory forecasting and shortage-risk decision-support application using independently generated synthetic data.":
    "使用独立生成的合成数据，进行库存预测和缺货风险评估的决策支持应用。",
  "Explore how forecasting and risk assessment can support healthcare inventory planning without using operational or patient data.":
    "探索如何在不使用运营或患者数据的情况下，通过预测与风险评估支持医疗库存规划。",
  "Implementation architecture has not yet been independently verified because the supplied repository is not publicly readable.":
    "由于提供的代码仓库无法公开读取，尚未对实现架构进行独立验证。",
  "Forecasting workflow described by the project brief": "项目简介中描述的预测工作流",
  "Shortage-risk decision support described by the project brief":
    "项目简介中描述的缺货风险决策支持",
  "Synthetic-data approach": "合成数据方案",
  "Technology stack pending repository verification": "技术栈待代码仓库验证",
  "Independently generated synthetic data, as documented in the project brief.":
    "如项目简介所述，使用独立生成的合成数据。",
  "Synthetic / non-production; implementation and metadata review pending.":
    "合成数据／非生产环境；实现与元数据仍待审查。",
  "Privacy review required": "需要隐私审查",
  "The supplied repository could not be accessed anonymously. Public linking is disabled.":
    "无法匿名访问提供的代码仓库，公开链接已禁用。",
  "Verify implementation against the project description": "根据项目说明核实实现情况",
  "Audit Git history and generated artifacts before publication": "发布前审查 Git 历史和生成的制品",
  "Evidence should be linked only after repository access and privacy checks succeed.":
    "只有在代码仓库可访问且通过隐私检查后，才能添加证据链接。",
  "Complete code and metadata audit": "完成代码与元数据审查",
  "Document verified model and validation methodology": "记录经过验证的模型与验证方法",
  "An interactive system for process discovery, conformance checking, queue analysis, and healthcare workflow exploration.":
    "用于流程发现、一致性检查、队列分析和医疗工作流探索的交互式系统。",
  "Explore operational flow, process variation, and queue behavior while avoiding confidential healthcare records.":
    "在避免使用机密医疗记录的前提下，探索运营流程、流程差异和队列行为。",
  "Process discovery described by the project brief": "项目简介中描述的流程发现",
  "Conformance checking described by the project brief": "项目简介中描述的一致性检查",
  "Queue analysis described by the project brief": "项目简介中描述的队列分析",
  "Data source and privacy classification require verification.": "数据来源与隐私分类有待核实。",
  "Publication blocked until data provenance and repository contents are reviewed.":
    "在审查数据来源及代码仓库内容前，暂停发布。",
  "Confirm data is synthetic or authorized": "确认数据为合成数据或已获授权",
  "Verify process-mining implementation and test coverage": "核实流程挖掘实现及测试覆盖情况",
  "Healthcare workflow projects require explicit data provenance before publication.":
    "医疗工作流项目在发布前必须明确数据来源。",
  "Complete repository audit": "完成代码仓库审查",
  "Add verified architecture and validation notes": "补充经过验证的架构和验证说明",
  "A geospatial analytics application exploring historical incident patterns around transit infrastructure with interactive maps and temporal analysis.":
    "通过交互式地图和时间分析，探索交通基础设施周边历史事件模式的地理空间分析应用。",
  "Explore historical reported-incident patterns near transit stops without presenting descriptive indicators as predictions of personal safety.":
    "探索交通站点附近的历史报告事件模式，并明确说明描述性指标并非个人安全预测。",
  "Streamlit interface → validation and filtering → Haversine/BallTree nearest-stop matching → aggregation and relative scoring → Folium and Altair views.":
    "Streamlit 界面 → 验证与筛选 → Haversine/BallTree 最近站点匹配 → 聚合与相对评分 → Folium 和 Altair 可视化。",
  "Synthetic demonstration mode": "合成数据演示模式",
  "File upload and schema validation": "文件上传与架构验证",
  "Nearest-stop matching": "最近站点匹配",
  "Temporal and event-day comparisons": "时间与活动日对比",
  "Relative intensity and severity indicators": "相对强度与严重程度指标",
  "The audited repository contains synthetic demonstration records. Its documentation references authorized public sources for optional local use.":
    "经审查的代码仓库包含合成演示记录。其文档提及可在本地选择使用的授权公开数据源。",
  "Synthetic demo is non-production. Original datasets are not included in the audited repository.":
    "合成演示数据不用于生产环境。经审查的代码仓库不包含原始数据集。",
  "Implemented — link withheld": "已实现 — 链接暂不公开",
  "Code is publicly readable, but commit metadata and repository documentation expose personal identity and education details. The README also contains unresolved merge markers.":
    "代码可公开读取，但提交元数据和仓库文档暴露了个人身份与教育信息；README 中也存在尚未解决的合并标记。",
  "Communicate proximity and score limitations clearly": "清楚说明距离指标和评分的局限性",
  "Keep event comparisons descriptive rather than causal":
    "将事件对比限定为描述性分析，不作因果推断",
  "Validate uploaded spatial data": "验证上传的空间数据",
  "Relative risk indicators need explicit methodological caveats.":
    "相对风险指标需要明确的方法论说明。",
  "Synthetic demo data improves reproducibility without distributing original records.":
    "合成演示数据有助于提升可复现性，同时避免分发原始记录。",
  "Remove identity disclosures and merge markers": "移除身份信息并解决合并标记",
  "Confirm collaborative publication permissions": "确认协作项目的发布权限",
  "Re-run tests in a clean environment": "在干净环境中重新运行测试",
  "A conversational support prototype with retrieval, intent handling, simulated support workflows, guardrails, and an offline deterministic mode.":
    "具备检索、意图处理、模拟支持工作流、安全护栏和离线确定性模式的对话式支持原型。",
  "Explore contextual support interactions and workflow orchestration without connecting to a live delivery platform.":
    "在不连接真实配送平台的情况下，探索上下文支持交互与工作流编排。",
  "Streamlit interface with an offline deterministic conversation path and an optional API-backed path using retrieval, tool selection, guardrails, local state, and evaluation utilities.":
    "Streamlit 界面提供离线确定性对话路径，以及可选的 API 路径；后者使用检索、工具选择、安全护栏、本地状态和评估工具。",
  "Offline conversation mode": "离线对话模式",
  "Intent and identifier extraction": "意图与标识符提取",
  "Context retention": "上下文保留",
  "Retrieval pipeline": "检索管道",
  "Tool-oriented support workflows": "面向工具的支持工作流",
  "Input and output guardrails": "输入与输出安全护栏",
  "Automated test files": "自动化测试文件",
  "Local sample order records and a curated support knowledge base are present in the audited repository.":
    "经审查的代码仓库中包含本地示例订单记录和整理后的支持知识库。",
  "Unsafe for direct publication in its current state: sample records include person-like names, emails, addresses, payment fragments, and team identity disclosures.":
    "当前状态不适合直接发布：示例记录包含类似真实个人的姓名、邮箱、地址、支付信息片段以及团队身份披露。",
  "Implemented — publication blocked": "已实现 — 暂停发布",
  "Public code was inspected. Repository contents and commit metadata disclose identities, and sample records require sanitization before linking.":
    "已检查公开代码。仓库内容和提交元数据暴露了身份信息，示例记录在添加链接前需要脱敏。",
  "Separate offline and API-backed capability claims": "区分离线与 API 支持的能力声明",
  "Constrain simulated actions": "限制模拟操作范围",
  "Prevent cross-account data access": "防止跨账户访问数据",
  "Remove identity-bearing sample records": "移除包含身份信息的示例记录",
  "A deterministic offline mode improves reproducibility.": "确定性的离线模式有助于提升可复现性。",
  "Demo datasets still require privacy review even when described as synthetic.":
    "即使标注为合成数据，演示数据集仍需经过隐私审查。",
  "Replace all person-like sample records": "替换所有类似真实个人的示例记录",
  "Remove identity and course metadata": "移除身份信息和课程元数据",
  "Verify content licensing and publication permission": "核实内容许可及发布权限",
  "Run security and UI tests after sanitization": "脱敏后运行安全与界面测试",
  "A manually maintained, chronological record based only on inspected repository states. No release date, test result, or performance claim is inferred.":
    "此时间线由人工维护，仅依据已检查的代码仓库状态记录；不会推测发布日期、测试结果或性能声明。",
  Project: "项目",
  Category: "类别",
  "Release status": "发布状态",
  "Analytics application": "分析应用",
  "AI application": "人工智能应用",
  "Review required": "需要审查",
  "Publication blocked": "暂停发布",
  "Create a reproducible geospatial exploration workflow using synthetic data and transparent analytical caveats.":
    "使用合成数据构建可复现的地理空间探索工作流，并清楚说明分析局限性。",
  "Added synthetic demonstration data": "添加合成演示数据",
  "Separated analytical functions from the Streamlit interface": "将分析函数与 Streamlit 界面分离",
  "Added validation, temporal views, event-day comparison, and test files":
    "添加验证、时间视图、活动日对比和测试文件",
  "Use Haversine distance and BallTree for nearest-stop matching":
    "使用 Haversine 距离和 BallTree 匹配最近站点",
  "Present scores as relative descriptive indicators": "将评分呈现为相对描述性指标",
  "Require explicit coverage confirmation before event-day comparison":
    "在进行活动日对比前要求明确确认数据覆盖范围",
  "Automated test files cover analytical functions and Streamlit behavior. Test results were not independently rerun during this portfolio audit.":
    "自动化测试文件覆盖分析函数和 Streamlit 行为。本次作品集审查未独立重新运行测试。",
  "Repository README contains unresolved merge markers": "代码仓库 README 中存在尚未解决的合并标记",
  "Commit and documentation metadata expose personal identity": "提交和文档元数据暴露了个人身份",
  "Collaborative publication permissions require confirmation": "协作项目的发布权限有待确认",
  "Sanitize identity metadata, resolve documentation conflicts, confirm permissions, and execute the test suite in a clean environment.":
    "清理身份元数据、解决文档冲突、确认发布权限，并在干净环境中运行测试套件。",
  "Demonstrate conversational support workflows with both reproducible offline behavior and an optional retrieval-backed architecture.":
    "通过可复现的离线行为和可选的检索增强架构，展示对话式支持工作流。",
  "Added deterministic offline conversation handling": "添加确定性的离线对话处理",
  "Retained optional retrieval and tool-oriented architecture": "保留可选的检索与工具导向架构",
  "Added guardrails, local persistence modules, evaluation utilities, and test files":
    "添加安全护栏、本地持久化模块、评估工具和测试文件",
  "Keep offline mode API-free": "确保离线模式不依赖 API",
  "Scope simulated actions to local data": "将模拟操作限制在本地数据范围内",
  "Separate deterministic demonstrations from API-backed capability claims":
    "区分确定性演示与 API 支持的能力声明",
  "Security, offline workflow, and UI test files are present. Test results were not independently rerun during this portfolio audit.":
    "代码库中包含安全、离线工作流和界面测试文件。本次作品集审查未独立重新运行测试。",
  "Sample data contains person-like identity and address fields":
    "示例数据包含类似真实个人的身份及地址字段",
  "Commit and project documentation expose identities": "提交记录和项目文档暴露身份信息",
  "Third-party content and collaborative permissions require review":
    "第三方内容和协作项目权限有待审查",
  "Replace sample records, remove identity metadata, confirm content rights, and rerun security and interface tests.":
    "替换示例记录、移除身份元数据、确认内容权利，并重新运行安全与界面测试。",
  "Audited source contains Python analytics, application, retrieval, workflow, and test modules.":
    "经审查的源代码包含 Python 分析、应用、检索、工作流和测试模块。",
  "Included in the career narrative; no approved public artifact was available in this audit.":
    "职业经历中有所提及；本次审查未发现获准公开的成果。",
  "Audited modules validate coordinates, identifiers, file formats, and analytical inputs.":
    "经审查的模块会验证坐标、标识符、文件格式和分析输入。",
  "Repository implementation is not publicly auditable yet.": "代码仓库实现目前尚无法公开审计。",
  "Audited source includes SQLite-backed conversation, order, ticket, and user modules.":
    "经审查的源代码包含基于 SQLite 的对话、订单、工单和用户模块。",
  "BallTree and Haversine implementations are present with automated test files.":
    "代码库中包含 BallTree 和 Haversine 实现及自动化测试文件。",
  "Audited modules implement relative intensity/severity scores and time-based aggregation.":
    "经审查的模块实现了相对强度／严重程度评分及基于时间的聚合。",
  "Described in the project brief; repository access is required for verification.":
    "项目简介中有所描述；需要访问代码仓库才能进行验证。",
  "Audited source contains chunking, ChromaDB retrieval, remote embedding integration, and source handling.":
    "经审查的源代码包含文本分块、ChromaDB 检索、远程嵌入集成和来源处理。",
  "Audited source includes tool definitions, parameter collection, execution paths, and guardrails.":
    "经审查的源代码包含工具定义、参数收集、执行路径和安全护栏。",
  "Prototype architecture is present; production reliability and public-safe data are not established.":
    "原型架构已具备；生产可靠性及适合公开的数据尚未得到确认。",
  "Described in the project brief; repository implementation is not publicly auditable.":
    "项目简介中有所描述；代码仓库实现目前尚无法公开审计。",
  "Described in the project brief; implementation details require verification.":
    "项目简介中有所描述；实现细节仍需核实。",
  "Audited repositories include Streamlit interfaces with filters, views, and workflow state.":
    "经审查的代码仓库包含带筛选器、视图和工作流状态的 Streamlit 界面。",
  "Folium maps and Altair charts are implemented in audited source.":
    "经审查的源代码实现了 Folium 地图和 Altair 图表。",
  "Both audited repositories contain analytical, security, offline workflow, and interface test files; results were not rerun during this portfolio audit.":
    "两个经审查的代码仓库都包含分析、安全、离线工作流和界面测试文件；本次作品集审查未重新运行测试。",
  "This portfolio applies publication flags and withholds links that failed privacy review.":
    "本作品集通过发布标记管理内容，并隐藏未通过隐私审查的链接。",
  "No approved deployment evidence was available in this audit.":
    "本次审查未发现获准公开的部署证据。",
  "v0.2 repository state": "v0.2 代码仓库状态",
  "v0.1 repository state": "v0.1 代码仓库状态",
  "Implementation changes": "实现变更",
  "Technical decisions": "技术决策",
  Validation: "验证情况",
  "Current limitations": "当前限制",
  "Next milestone": "下一阶段目标",
  "No development records match all selected filters.": "没有符合所有筛选条件的开发记录。",
  "Build privacy-aware technical demonstrations": "构建注重隐私的技术演示",
  "Connect model outputs to decision workflows": "将模型输出接入决策工作流",
  "Current portfolio registry and privacy audit.": "当前作品集项目总览与隐私审查。",
  "Data and AI systems": "数据与人工智能系统",
  "ETL workflows": "ETL 工作流",
  "Exception analysis": "异常分析",
  "Integrated reporting outputs": "集成报告结果",
  "Make prototypes reproducible": "提升原型的可复现性",
  "Reconciliation workflows": "对账工作流",
  "Verified implementation evidence is available for transit analytics and the delivery agent; public links are withheld pending privacy remediation.":
    "交通分析和配送代理已有经验证的实现证据；在完成隐私整改前，公开链接仍将隐藏。",
  "Healthcare Inventory Risk Forecasting": "医疗库存风险预测",
  "Healthcare Process Queue Mining": "医疗流程队列挖掘",
  "Toronto Transit Safety Analytics": "多伦多公共交通安全分析",
  "Food Delivery AI Agent": "外卖人工智能代理",
  "Predictive Analytics and Healthcare Supply Chain": "预测分析与医疗供应链",
  "Operations Research and Process Analytics": "运筹学与流程分析",
  "Generative AI and Conversational Systems": "生成式人工智能与对话系统",
  "Data validation and transformation": "数据验证与转换",
  "Local persistence": "本地持久化",
  "Geospatial nearest-neighbour analysis": "地理空间最近邻分析",
  "Relative scoring and temporal analysis": "相对评分与时间分析",
  "Forecasting and explainability": "预测与可解释性",
  "Retrieval-augmented generation": "检索增强生成",
  "Tool-oriented conversational workflows": "面向工具的对话式工作流",
  "AI agents for decision support": "决策支持人工智能代理",
  "Process and queue analytics": "流程与队列分析",
  "Scenario analysis": "情景分析",
  "Interactive analytical interfaces": "交互式分析界面",
  "Analytical visualization": "分析可视化",
  "Automated reporting": "自动化报告",
  "Automated testing": "自动化测试",
  "Privacy-aware publication": "注重隐私的发布",
  "Application deployment": "应用部署",
};

export function translate(text: string, language: Language): string {
  if (language === "en") return text;
  const exact = chinese[text];
  if (exact) return exact;

  const countMatch = /^Showing (\d+) of (\d+) projects$/.exec(text);
  if (countMatch) return `共 ${countMatch[2]} 个项目，当前显示 ${countMatch[1]} 个`;

  const capabilityCount = /^(\d+) capabilities$/.exec(text);
  if (capabilityCount) return `${capabilityCount[1]} 项能力`;

  return text;
}
