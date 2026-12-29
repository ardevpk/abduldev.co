export type Locale = {
  lang: string
  path: string
  label: string
  title: string
  description: string
  h1: string
  intro: string
  book: string
  emailLabel: string
  proofTitle: string
  proof: string[]
  servicesTitle: string
  services: { name: string; body: string }[]
  aboutTitle: string
  about: string[]
  contactTitle: string
  contact: string
  english: string
}

export const locales: Record<string, Locale> = {
  de: {
    lang: 'de',
    path: '/de',
    label: 'Deutsch',
    title: 'KI-Entwickler für Telefonassistenten & Automatisierung',
    description: 'Freiberuflicher Senior KI-Entwickler: KI-Telefonassistenten, Prozessautomatisierung mit n8n, individuelle CRM-Systeme und KI-Agenten für Unternehmen.',
    h1: 'Ich entwickle Software, die ans Telefon geht, damit Ihr Team es nicht muss.',
    intro: 'Ich bin Abdul Rehman, Senior AI Engineer mit 8 Jahren Erfahrung in der Softwareentwicklung. Ich baue KI-Telefonassistenten, interne Tools und Automatisierungen.',
    book: '15-Minuten-Gespräch buchen',
    emailLabel: 'E-Mail schreiben',
    proofTitle: 'Bisherige Arbeit',
    proof: [
      'Sprachassistenten für über 100 Chiropraktik- und Physiotherapiepraxen in den USA und Kanada',
      'Über 10 Projekte für Bauunternehmen und Autowerkstätten',
      'Leads im Gesamtwert von über 750.000 US-Dollar für lokale Unternehmen',
      'Eigene Software für rund 50 US-Dollar Serverkosten im Monat statt Abos für Tausende Dollar im Jahr',
    ],
    servicesTitle: 'Was ich baue',
    services: [
      { name: 'KI-Telefonassistenten', body: 'Nehmen Anrufe an, vereinbaren Termine und leiten bei Bedarf an Ihr Team weiter.' },
      { name: 'Prozessautomatisierung', body: 'Mit n8n oder eigenem Code: weniger Kopieren, Nachfassen und manuelle Berichte.' },
      { name: 'CRM und interne Tools', body: 'Software, die zu Ihren Abläufen passt, ohne Kosten pro Nutzer.' },
      { name: 'KI-Agenten und RAG', body: 'KI-Funktionen für SaaS-Produkte und interne Daten, getestet und überwacht.' },
    ],
    aboutTitle: 'Erfahrung',
    about: [
      'Ich habe in großen Unternehmen gearbeitet, Entwicklerteams geleitet und Lumi AI mitentwickelt, das eine Seed-Runde über 3,7 Millionen US-Dollar abgeschlossen hat.',
      'Mit Sprachmodellen arbeite ich seit Ende 2022. KI beschleunigt meine Arbeit, aber jede Zeile Code wird vor dem Merge geprüft.',
    ],
    contactTitle: 'Welche Aufgabe kostet Ihr Team die meiste Zeit?',
    contact: 'Schreiben Sie mir kurz, worum es geht. Ich sage Ihnen ehrlich, ob sich eine Automatisierung lohnt.',
    english: 'Projektsprache ist Englisch.',
  },
  ja: {
    lang: 'ja',
    path: '/ja',
    label: '日本語',
    title: 'AI音声エージェント・業務自動化エンジニア',
    description: 'AI電話受付、業務自動化、カスタムCRM、AIエージェント・RAG開発を手がけるフリーランスのシニアAIエンジニア。ソフトウェア開発歴8年。',
    h1: '電話対応は、AIに任せられます。',
    intro: 'シニアAIエンジニアのAbdul Rehmanです。ソフトウェア開発歴は8年。AI電話受付、社内ツール、業務自動化の仕組みを開発しています。',
    book: '15分の相談を予約',
    emailLabel: 'メールで問い合わせ',
    proofTitle: 'これまでの実績',
    proof: [
      '米国・カナダのカイロプラクティックおよび理学療法クリニック100件以上に音声エージェントを開発',
      '建設業・自動車修理業向けに10件以上',
      '地域企業に総額75万ドル以上相当の見込み客を創出',
      '年間数千ドルのサブスクリプションを、サーバー費用が月50ドル程度の自社ツールに置き換え',
    ],
    servicesTitle: '開発できるもの',
    services: [
      { name: 'AI電話受付', body: '電話に応答し、予約を取り、必要なときは担当者につなぎます。' },
      { name: '業務自動化', body: 'n8nや独自コードで、転記、フォロー連絡、レポート作成を自動化します。' },
      { name: 'CRM・社内ツール', body: '現場の業務に合わせて開発します。ユーザー数ごとの課金はありません。' },
      { name: 'AIエージェント・RAG', body: 'SaaS製品や社内データ向けのAI機能を、テストと監視を含めて開発します。' },
    ],
    aboutTitle: '経歴',
    about: [
      '大企業での開発やエンジニアチームのリーダーを経験し、シードラウンドで370万ドルを調達したLumi AIの開発にも携わりました。',
      '2022年末から大規模言語モデルを使った開発に取り組んでいます。AIで開発を速めつつ、すべてのコードをマージ前にレビューしています。',
    ],
    contactTitle: '一番時間がかかっている作業は何ですか？',
    contact: '概要をメールでお送りください。自動化する価値があるかどうか、率直にお伝えします。',
    english: 'やり取りは英語で行います。',
  },
  zh: {
    lang: 'zh-Hans',
    path: '/zh',
    label: '简体中文',
    title: 'AI 语音客服与业务自动化工程师',
    description: '资深 AI 工程师，8 年软件开发经验。提供 AI 电话接待、业务流程自动化、定制 CRM 与内部工具、AI 智能体和 RAG 开发服务。',
    h1: '我开发能替您团队接电话的软件。',
    intro: '我是 Abdul Rehman，资深 AI 工程师，有 8 年软件开发经验，专注于 AI 电话接待、内部工具和业务自动化。',
    book: '预约 15 分钟通话',
    emailLabel: '发送邮件',
    proofTitle: '过往成果',
    proof: [
      '为美国和加拿大 100 多家脊椎按摩与物理治疗诊所开发语音智能体',
      '为 10 多家建筑和汽车维修企业提供同类服务',
      '为本地企业带来总价值超过 75 万美元的销售线索',
      '用自有软件取代每年数千美元的订阅，服务器费用每月约 50 美元',
    ],
    servicesTitle: '我能做什么',
    services: [
      { name: 'AI 电话接待', body: '接听来电、安排预约，并在需要时转接给您的团队。' },
      { name: '业务流程自动化', body: '用 n8n 或自研代码处理重复录入、客户跟进和报表。' },
      { name: '定制 CRM 与内部工具', body: '按您的工作方式开发，不按用户数收费。' },
      { name: 'AI 智能体与 RAG', body: '为 SaaS 产品和内部数据开发 AI 功能，包含测试与监控。' },
    ],
    aboutTitle: '经验',
    about: [
      '我曾在大型企业工作，带领过工程师团队，并参与开发了完成 370 万美元种子轮融资的 Lumi AI。',
      '我从 2022 年底开始使用大语言模型进行开发。AI 让开发更快，但每一行代码在合并前都会经过审查。',
    ],
    contactTitle: '哪项工作最耗费您团队的时间？',
    contact: '请发邮件简单说明情况。是否值得自动化，我会如实告诉您。',
    english: '项目沟通语言为英语。',
  },
}
