import type { CustSearchLocaleKey } from './en.ts'

/**
 * Simplified Chinese copy. Typed against {@link CustSearchLocaleKey}, so a key
 * missing from (or added only to) this dictionary is a compile error.
 */
export const zh: Record<CustSearchLocaleKey, string> = {
  'header.sortModeActive': '排序模式',
  'header.detailMode': '详细配置模式',
  'header.defaultTimeout': '全局默认超时:',
  'header.saving': '保存中...',
  'header.save': '保存配置',
  'header.saveSuccess': '配置已保存并生效',
  'header.unsavedChanges': '配置已修改，保存配置后生效',
  'header.unsavedWithClearedOnly': '已标记清空 {names} 的凭据，保存配置后生效',
  'header.unsavedWithClearedAndOther':
    '配置已修改（已标记清空 {names} 的凭据），保存配置后生效',
  'header.saveFailed': '保存失败:',
  'header.loadFailed': '加载失败:',
  'error.unauthorized':
    '浏览器会话未认证或已过期，请重新打开 `dsh web` 启动时打印的带 token 链接。',
  'error.forbidden':
    '请求被 DSH 的 Host/Origin 校验拒绝。若通过非本机地址访问，请将该地址加入 client-connection 的 `trustedHosts`。',
  'header.loading': '正在加载搜索插件配置...',
  'header.noEnabledEngines':
    '当前未启用任何搜索引擎，请切换至详细配置模式开启引擎。',
  'badge.bridge': '官方直连',
  'badge.keyed': '需凭据',
  'badge.free': '免费免Key',
  'badge.disabled': '已禁用',
  'badge.enabled': '已启用',
  'badge.clickToEnable': '未启用',
  'detail.timeoutLabel': '单引擎超时时间 (毫秒)',
  'detail.timeoutPlaceholder': '跟随全局 ({timeout}ms)',
  'detail.keyRefLabel': '凭据引用名 (KeyRef)',
  'detail.apiKeyLabel': 'API Key 配置',
  'detail.apiKeyPlaceholderConfigured': '已配置凭据 (输入新密钥以覆盖)',
  'detail.apiKeyPlaceholderEmpty': '输入 API Key',
  'detail.clearKey': '清空凭据',
  'detail.clearKeyTitle': '从凭据中心移除该 KeyRef 的值',
  'detail.undoClearKey': '撤销清空',
  'detail.undoClearKeyTitle': '取消清空标记，恢复凭据配置',
  'detail.keyStatusMarkedClear': '已标记清空',
  'detail.apiKeyPlaceholderClearing': '已标记清空凭据 (保存配置后生效)',
  'detail.clearKeyMarked': '已标记清空 {name} 的凭据，保存配置后生效',
  'detail.keyStatusCredentials': '已设置凭据',
  'detail.keyStatusEnv': '环境变量生效',
  'detail.keyStatusMissing': '未配置凭据',
  'detail.marketLabel': '检索语言市场 (Market)',
  'detail.searxngLabel': '自定义实例列表 (逗号分隔，留空使用公共节点)',
  'sort.dragHandleTitle': '按住拖动调整引擎调用优先级',
  'sort.dropHere': '放置于此位置',
  'sort.placeholderEngine': '移动: {name}',
  'footer.save': '保存配置',
  'footer.saving': '保存中...',
  'footer.testSearch': '测试搜索',
  'footer.enabledCount': '已启用 {count} 个搜索引擎',
  'footer.enabledCountRatio': '已启用 {enabled} / {total}',
  'testModal.title': '测试搜索',
  'testModal.searchPlaceholder': '输入搜索关键词...',
  'testModal.searchBtn': '搜索',
  'testModal.searchingBtn': '检索中...',
  'testModal.noEnabledEngines':
    '当前未启用任何搜索引擎，请在配置中开启至少一个引擎后再测试。',
  'testModal.emptyState': '输入关键词并点击「搜索」，将测试已启用的搜索引擎',
  'testModal.statusPending': '待测试',
  'testModal.statusSearching': '检索中...',
  'testModal.statusSuccess': '成功 ({count} 条结果，耗时 {ms}ms)',
  'testModal.statusEmpty': '成功 (未返回结果，耗时 {ms}ms)',
  'testModal.statusFailed': '失败 (耗时 {ms}ms)',
  'testModal.retry': '重试',
  'testModal.expand': '展开',
  'testModal.collapse': '收起',
  'testModal.expandAll': '全部展开',
  'testModal.collapseAll': '全部收起',
  'testModal.expandSnippet': '点击空白处展开完整摘要',
  'testModal.collapseSnippet': '点击空白处收起摘要',
  'testModal.close': '关闭',
  'testModal.noResults': '未检索到匹配的网页结果。',
  'testModal.summary':
    '共测试 {total} 个引擎：{success} 个成功，{failed} 个失败',
  'engines.deepseek.name': 'DeepSeek Official',
  'engines.deepseek.description':
    '桥接官方 DeepSeek 搜索提供方：优先使用直连 Search API，回退到 Messages web_search。API Key 与端点请在官方「网页搜索与获取」设置卡片中配置。',
  'engines.bing.name': 'Bing Search',
  'engines.bing.description': '微软必应网页搜索，支持多语言与地区本地化检索',
  'engines.ddg.name': 'DuckDuckGo',
  'engines.ddg.description': 'DuckDuckGo 隐私网页搜索，HTML/Lite 双模自动重试',
  'engines.searxng.name': 'SearXNG',
  'engines.searxng.description':
    'SearXNG 元搜索引擎，自动轮换公共与自建实例聚合检索',
  'engines.tavily.name': 'Tavily Search',
  'engines.tavily.description':
    '针对大语言模型优化的 AI 搜索，支持自定义 KeyRef 或免 Key 匿名额度',
  'engines.anysearch.name': 'AnySearch',
  'engines.anysearch.description': '免费免 Key 的 AI 结构化搜索端点',
  'engines.exa.name': 'Exa Search',
  'engines.exa.description':
    '神经网络 AI 语义搜索，支持自定义 KeyRef 或公共 MCP 免 Key 访问',
  'engines.keenable.name': 'Keenable Search',
  'engines.keenable.description':
    '实时网页检索，支持自定义 KeyRef；未配置凭据时自动使用免 Key MCP 匿名额度',
  'engines.firecrawl.name': 'Firecrawl Search',
  'engines.firecrawl.description':
    '面向 AI 的网页抓取与检索，支持自定义 KeyRef 或免 Key 匿名额度',
  'engines.parallel.name': 'Parallel Search',
  'engines.parallel.description':
    'Parallel.ai 自然语言目标检索，支持自定义 KeyRef；未配置凭据时自动使用免费 MCP 匿名额度',
  'engines.perplexity.name': 'Perplexity Search',
  'engines.perplexity.description':
    'Perplexity Sonar 在线检索并返回带引用的生成式答案，需配置 API Key',
  'test.timeout': '请求超时',
} as const
