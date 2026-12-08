// ==================== MAIN APPLICATION LOGIC ====================

// Explicitly export I18N to window so core.js t() function can access it
window.I18N = {
    zh: {
        phTitle: 'Ingress 赛季计划工具',
        phDesc: '敬请期待新赛季！在此期间，您可以回顾以下历史赛季：',
        inputTotal: '输入游戏内当前总分',
        inputPlaceholder: '点击输入',
        inputHint: 'Season Tokens 统计值',
        plannedRange: '计划最终获得区间',
        calculatingStatus: '根据潜力计算中...',
        nextTierLabel: '下一等级还差',
        loading: '加载中...',
        thActivity: '活动项目',
        thMax: '单项最大值',
        thPlanned: '计划完成度',
        thActual: '实际完成(计算/输入)',
        thUpdated: '最后更新',
        footerFormula: '每日任务得分 = 总分 - 其他项目实得分之和。',
        seeRange: '请见最终得分区间',
        daysCompleted: (d) => `约等效 ${d} 天`,
        bountyHint: (p) => `明天起至季末最高还可得: ${p} tokens`,
        bountyHintWithExtra: (free, extra, days, total) => `明天起至季末最高还可得: ${free} + ${extra} (额外 ${days} 天付费任务) = ${total} tokens`,
        reachedPlatinum: '已达成 Platinum!',
        reachedTier: (name) => `已达成 ${name}!`,
        toTier: (name) => `距离 ${name} 勋章`,
        maxTierForecast: (name) => `最高预计可获 ${name} 勋章`,
        noTierForecast: '预计不足以获得勋章',
        localTime: '本地时间',
        contactMe: '联系我：',
        textMigration: '数据迁移',
        btnShareUrl: '分享链接 & 二维码',
        btnExportJson: '导出 JSON 文件',
        btnImportJson: '导入 JSON 文件',
        modalShareTitle: '数据分享',
        modalShareDesc: '扫码或复制链接在其他设备上同步您的计划。',
        btnClose: '关闭',
        btnCopy: '复制链接',
        copySuccess: '链接已复制到剪贴板',
        syncConfirm: '检测到同步数据，是否覆盖本地记录？',
        importSuccess: '导入成功！',
        invalidData: '无效的数据格式！',
        wrongSeason: (s) => `此数据属于其他赛季 (${s})，是否仍要导入？`,
        confirmMergeAllSeasons: '检测到多赛季全量数据，是否覆盖本地所有赛季记录？',
        textCardModule: '赛季纪念卡片',
        agentPlaceholder: '特工代号 (Agent Name)',
        optThemeDefault: '默认 (深色)',
        optThemeRes: '抵抗军 (蓝色)',
        optThemeEnl: '启盟军 (绿色)',
        btnGenerateCard: '生成纪念卡片',
        modalCardTitle: '保存纪念卡片',
        modalCardDesc: '生成完成！电脑上可右键另存为，手机上长按下方图片保存到相册，或分享给朋友。',
        statBounties: '每日任务',
        statIFS: 'IFS (First Saturday)',
        statEvents: '现场活动与行动',
        statAnomaly: 'Anomaly 现场',
        statShardStorm: '碎片风暴',
        optionalTierToggle: '显示转生之翼金牌 (40k)',
        optionalTierTooltip: '转生之翼仅对已转生 (Recursed) 特工显示；未转生特工最高显示金牌。',
        extraBountyToggle: '+ 添加额外付费每日任务 (+40/天)',
        extraBountyLabel: '额外付费每日任务',
        extraBountyDaysUnit: '天',
        extraBountyReset: '清除',
        extraBountyHide: '收起',
        dateTba: '日期待公布',
        pctComplete: (p) => `目标完成 ${p}%`,
        bountyComplete: (p) => `完成 ${p}%`,
        congratsCardMsg: (t) => `获得 ${t} 奖牌！`,
        motivationBadge: (t) => `恭喜您已达成 ${t} 奖牌，快来生成纪念卡片分享一下吧！`,
        motivationNormal: '赛季即将结束，来生成一张专属您的赛季成绩卡片吧！',
        startsIn: (t) => `${t} 后开始`,
        endsIn: (t) => `${t} 后结束`,
        ended: '已结束',
        unitDay: '天',
        unitHour: '小时',
        unitMinute: '分',
        btnSyncLegacy: '从旧版网站同步',
        btnManualImportStr: '手动导入旧版网站数据',
        migNoDataFound: '在迁移数据中未找到 2026 Q2 Orion 的数据。',
        migOverwriteConfirm: '发现现有 2026 Q2 Orion 记录。是否覆盖为来自 cyblocker.com/ingress 的旧数据？警告：此操作无法撤销。',
        migSuccess: '迁移成功！您的旧数据已导入。',
        promptManualImport: '粘贴手动导出文本（以 AGENTSKIT_ 开头）：',
        migInvalidFormatStr: '格式无效。文本必须以 AGENTSKIT_ 开头',
        migBannerTitle: '新赛季数据迁移',
        migBannerDesc: '检测到您尚未在 Agents Kit 记录数据。如果您有旧站点的记录，可以通过以下方式快速同步。',
        limitLabel: '上限',
    },
    en: {
        phTitle: 'Ingress Season Planner',
        phDesc: 'Please look forward to the new season! Meanwhile, review past seasons below:',
        inputTotal: 'Enter Current In-Game Total',
        inputPlaceholder: 'Click to enter',
        inputHint: 'Season Tokens total',
        plannedRange: 'Projected Final Range',
        calculatingStatus: 'Calculating based on potential...',
        nextTierLabel: 'Until Next Tier',
        loading: 'Loading...',
        thActivity: 'Activity',
        thMax: 'Max Tokens',
        thPlanned: 'Planned',
        thActual: 'Actual (Calc/Input)',
        thUpdated: 'Last Updated',
        footerFormula: 'Daily bounty score = Total - sum of all other actual scores.',
        seeRange: 'See projected range',
        daysCompleted: (d) => `~${d} days equivalent`,
        bountyHint: (p) => `Max remaining from tomorrow to season end: ${p} tokens`,
        bountyHintWithExtra: (free, extra, days, total) => `Max remaining: ${free} + ${extra} (${days}d extra paid) = ${total} tokens`,
        reachedPlatinum: 'Platinum Achieved!',
        reachedTier: (name) => `${name} Achieved!`,
        toTier: (name) => `Until ${name} Badge`,
        maxTierForecast: (name) => `Projected max: ${name} Badge`,
        noTierForecast: 'Not enough for any badge',
        localTime: 'local time',
        contactMe: 'Contact Me: ',
        textMigration: 'Data Migration',
        btnShareUrl: 'Share Link & QR',
        btnExportJson: 'Export JSON',
        btnImportJson: 'Import JSON',
        modalShareTitle: 'Share Data',
        modalShareDesc: 'Scan the QR or copy the link to sync your plan on other devices.',
        btnClose: 'Close',
        btnCopy: 'Copy Link',
        copySuccess: 'Link copied to clipboard',
        syncConfirm: 'Sync data detected. Overwrite local records?',
        importSuccess: 'Import successful!',
        invalidData: 'Invalid data format!',
        wrongSeason: (s) => `This data belongs to another season (${s}). Import anyway?`,
        confirmMergeAllSeasons: 'Multi-season data detected. Overwrite all local season records?',
        textCardModule: 'Commemorative Card',
        agentPlaceholder: 'Agent Name',
        optThemeDefault: 'Default (Dark)',
        optThemeRes: 'Resistance (Blue)',
        optThemeEnl: 'Enlightened (Green)',
        btnGenerateCard: 'Generate Card',
        modalCardTitle: 'Save Commemorative Card',
        modalCardDesc: 'Card generated! Right-click to save on PC, or long-press the image on mobile devices.',
        statBounties: 'Bounties',
        statIFS: 'IFS (First Saturday)',
        statEvents: 'Events & Ops',
        statAnomaly: 'Anomaly',
        statShardStorm: 'Shard Storm',
        optionalTierToggle: 'Show Gold with Recursion Wings (40k)',
        optionalTierTooltip: 'Recursion Wings show only for Agents who have Recursed. Non-Recursed Agents see the Gold medal.',
        extraBountyToggle: '+ Add extra paid bounties (+40/day)',
        extraBountyLabel: 'Extra paid bounties',
        extraBountyDaysUnit: 'days',
        extraBountyReset: 'Clear',
        extraBountyHide: 'Hide',
        dateTba: 'Dates TBA',
        pctComplete: (p) => `${p}% of Target`,
        bountyComplete: (p) => `${p}% Complete`,
        congratsCardMsg: (t) => `${t} Badge Earned!`,
        motivationBadge: (t) => `Congratulations on reaching the ${t} badge! Generate a card to share it!`,
        motivationNormal: 'The season is coming to a close. Generate your personalized commemorative card!',
        startsIn: (t) => `Starts in ${t}`,
        endsIn: (t) => `Ends in ${t}`,
        ended: 'Ended',
        unitDay: 'd',
        unitHour: 'h',
        unitMinute: 'm',
        btnSyncLegacy: 'Sync from Legacy Site',
        btnManualImportStr: 'Manual Import String',
        migNoDataFound: 'No 2026 Q2 Orion data found in the migration payload.',
        migOverwriteConfirm: 'Found existing record. Overwrite with legacy data from cyblocker.com/ingress? WARNING: This cannot be undone.',
        migSuccess: 'Migration successful! Your legacy data has been imported.',
        promptManualImport: 'Paste the manual export string (starting with AGENTSKIT_):',
        migInvalidFormatStr: 'Invalid format. The string must start with AGENTSKIT_',
        migBannerTitle: 'Data Migration',
        migBannerDesc: 'It seems you haven\'t recorded any data on Agents Kit yet. If you have records on the legacy site, you can sync them now.',
        limitLabel: 'Limit',
    },
    ja: {
        phTitle: 'Ingress シーズンプランナー',
        phDesc: '新シーズンにご期待ください！その间、以下の过去のシーズンを振り返ることができます：',
        inputTotal: 'ゲーム内の現在の総トークンを入力',
        inputPlaceholder: 'クリックして入力',
        inputHint: 'Season Tokens 合计値',
        plannedRange: '予想获得トークン範囲',
        calculatingStatus: 'ポテンシャルから计算中...',
        nextTierLabel: '次のランクまで',
        loading: '読み込み中...',
        thActivity: 'OP/イベント',
        thMax: '最大値',
        thPlanned: '計画',
        thActual: '実績（計算/入力）',
        thUpdated: '最終更新',
        footerFormula: 'デイリータスクトークン = 総トークン - 他項目の実績合計',
        seeRange: '予想範囲を参照',
        daysCompleted: (d) => `約${d}日相当`,
        bountyHint: (p) => `明日からシーズン終了までの最大獲得可能数: ${p} tokens`,
        bountyHintWithExtra: (free, extra, days, total) => `シーズン終了までの最大獲得可能数: ${free} + ${extra} (有料追加 ${days}日) = ${total} tokens`,
        reachedPlatinum: 'Platinum 達成！',
        reachedTier: (name) => `${name} 達成！`,
        toTier: (name) => `${name} メダルまであと`,
        maxTierForecast: (name) => `予想される最大メダル: ${name}`,
        noTierForecast: 'メダル獲得には不十分と予想されます',
        localTime: '現地時間',
        contactMe: '連絡先：',
        textMigration: 'データ移行',
        btnShareUrl: 'リンク & QRコードを共有',
        btnExportJson: 'JSONをエクスポート',
        btnImportJson: 'JSONをインポート',
        modalShareTitle: 'データ共有',
        modalShareDesc: 'QRコードをスキャンするか、リンクをコピーして他のデバイスと同期します。',
        btnClose: '閉じる',
        btnCopy: 'リンクをコピー',
        copySuccess: 'リンクをクリップボードにコピーしました',
        syncConfirm: '同期データが検出されました。ローカルの記録を上書きしますか？',
        importSuccess: 'インポート成功！',
        invalidData: '無効なデータ形式です！',
        wrongSeason: (s) => `このデータは別のシーズン (${s}) のものです。インポートしますか？`,
        confirmMergeAllSeasons: '複数シーズンのデータを検出しました。ローカルの全記録を上書きしますか？',
        textCardModule: '記念カード生成',
        agentPlaceholder: 'エージェント名 (AG)',
        optThemeDefault: 'デフォルト (ダーク)',
        optThemeRes: 'レジスタンス (青)',
        optThemeEnl: 'エンライテンド (緑)',
        btnGenerateCard: 'カードを生成',
        modalCardTitle: '記念カードを保存',
        modalCardDesc: '生成完了！PCでは右クリック、スマートフォンでは画像を長押しして保存してください。',
        statBounties: 'デイリーバウンティ',
        statIFS: 'IFS (First Saturday)',
        statEvents: 'イベント & OP',
        statAnomaly: 'アノマリー',
        statShardStorm: 'シャードストーム',
        optionalTierToggle: 'リカージョンウィングを表示 (40k)',
        optionalTierTooltip: 'リカージョンウィングはリカージョン済みのエージェントにのみ表示されます。未リカージョンの場合はゴールドメダルが表示されます。',
        extraBountyToggle: '+ 有料追加バウンティを計画に追加 (+40/日)',
        extraBountyLabel: '追加有料バウンティ',
        extraBountyDaysUnit: '日',
        extraBountyReset: 'クリア',
        extraBountyHide: '閉じる',
        dateTba: '日程未定',
        pctComplete: (p) => `計画達成率 ${p}%`,
        bountyComplete: (p) => `達成率 ${p}%`,
        congratsCardMsg: (t) => `${t} メダル獲得！`,
        motivationBadge: (t) => `${t} メダル獲得おめでとうございます！記念カードを生成してシェアしましょう！`,
        motivationNormal: 'シーズンが終了に近づいています。あなただけの記念カードを作りましょう！',
        startsIn: (t) => `あと ${t} で開始`,
        endsIn: (t) => `あと ${t} で終了`,
        ended: '終了',
        unitDay: '日',
        unitHour: '時間',
        unitMinute: '分',
        btnSyncLegacy: '旧サイトから同期',
        btnManualImportStr: '文字列を手動インポート',
        migNoDataFound: '移行データに 2026 Q2 Orion のデータが見つかりませんでした。',
        migOverwriteConfirm: '既存の記録が見つかりました。cyblocker.com/ingress の旧データで上書きしますか？ 警告: この操作は元に戻せません。',
        migSuccess: '移行に成功しました！旧データがインポートされました。',
        promptManualImport: '手動エクスポート用の文字列（AGENTSKIT_ で始まる）を貼り付けてください：',
        migInvalidFormatStr: '無効な形式です。文字列は AGENTSKIT_ で始まる必要があります',
        migBannerTitle: 'データ移行',
        migBannerDesc: 'Agents Kit にまだデータが記録されていないようです。旧サイトに記録がある場合は、今すぐ同期できます。',
        limitLabel: '上限',
    },
    de: {
        phTitle: 'Ingress Saisonplaner',
        phDesc: 'Freuen Sie sich auf die neue Saison! In der Zwischenzeit können Sie die vergangenen Saisons unten einsehen:',
        inputTotal: 'Aktuelle In-Game Punktzahl eingeben',
        inputPlaceholder: 'Zum Eingeben klicken',
        inputHint: 'Saison-Token gesamt',
        plannedRange: 'Prognostizierter Endbereich',
        calculatingStatus: 'Berechnung basierend auf Potenzial...',
        nextTierLabel: 'Bis zur nächsten Stufe',
        loading: 'Wird geladen...',
        thActivity: 'Aktivität',
        thMax: 'Max. Token',
        thPlanned: 'Geplant',
        thActual: 'Aktuell (Berechnet/Eingegeben)',
        thUpdated: 'Zuletzt aktualisiert',
        footerFormula: 'Tägliche Bounty-Punktzahl = Gesamt - Summe aller anderen tatsächlichen Punktzahlen.',
        seeRange: 'Voraussichtlichen Bereich ansehen',
        daysCompleted: (d) => `~${d} Tage äquivalent`,
        bountyHint: (p) => `Max. verbleibend ab morgen bis Saisonende: ${p} Token`,
        bountyHintWithExtra: (free, extra, days, total) => `Max. verbleibend: ${free} + ${extra} (${days} T. bezahlt) = ${total} Token`,
        reachedPlatinum: 'Platin erreicht!',
        reachedTier: (name) => `${name} erreicht!`,
        toTier: (name) => `Bis zur ${name}-Medaille`,
        maxTierForecast: (name) => `Prognostiziertes Max.: ${name}-Medaille`,
        noTierForecast: 'Nicht genug für eine Medaille',
        localTime: 'Ortszeit',
        contactMe: 'Kontaktieren Sie mich: ',
        textMigration: 'Datenmigration',
        btnShareUrl: 'Link & QR-Code teilen',
        btnExportJson: 'Als JSON exportieren',
        btnImportJson: 'JSON importieren',
        modalShareTitle: 'Daten teilen',
        modalShareDesc: 'Scannen Sie den QR-Code oder kopieren Sie den Link, um Ihren Plan auf anderen Geräten zu synchronisieren.',
        btnClose: 'Schließen',
        btnCopy: 'Link kopieren',
        copySuccess: 'Link in die Zwischenablage kopiert',
        syncConfirm: 'Synchronisationsdaten erkannt. Lokale Datensätze überschreiben?',
        importSuccess: 'Import erfolgreich!',
        invalidData: 'Ungültiges Datenformat!',
        wrongSeason: (s) => `Diese Daten gehören zu einer anderen Saison (${s}). Trotzdem importieren?`,
        confirmMergeAllSeasons: 'Mehrere Saisondaten erkannt. Alle lokalen Saisondatensätze überschreiben?',
        textCardModule: 'Erinnerungskarte',
        agentPlaceholder: 'Agentenname (Agent Name)',
        optThemeDefault: 'Standard (Dunkel)',
        optThemeRes: 'Widerstand (Blau)',
        optThemeEnl: 'Erleuchtete (Grün)',
        btnGenerateCard: 'Karte generieren',
        modalCardTitle: 'Erinnerungskarte speichern',
        modalCardDesc: 'Karte generiert! Auf dem PC Rechtsklick zum Speichern, auf Mobilgeräten das Bild lange gedrückt halten.',
        statBounties: 'Bounties',
        statIFS: 'IFS (First Saturday)',
        statEvents: 'Events & Ops',
        statAnomaly: 'Anomalie',
        statShardStorm: 'Shard-Sturm',
        optionalTierToggle: 'Gold mit Rekursionsflügeln anzeigen (40k)',
        optionalTierTooltip: 'Rekursionsflügel werden nur für rekursierte Agenten angezeigt. Nicht-rekursierte Agenten erhalten die Goldmedaille.',
        extraBountyToggle: '+ Zusätzliche bezahlte Bounties (+40/Tag)',
        extraBountyLabel: 'Extra bezahlte Bounties',
        extraBountyDaysUnit: 'Tage',
        extraBountyReset: 'Zurücksetzen',
        extraBountyHide: 'Ausblenden',
        dateTba: 'Termine TBA',
        pctComplete: (p) => `${p}% des Ziels`,
        bountyComplete: (p) => `${p}% abgeschlossen`,
        congratsCardMsg: (t) => `${t}-Medaille verdient!`,
        motivationBadge: (t) => `Herzlichen Glückwunsch zum Erreichen der ${t}-Medaille! Generieren Sie eine Karte, um sie zu teilen!`,
        motivationNormal: 'Die Saison neigt sich dem Ende zu. Generieren Sie Ihre personalisierte Erinnerungskarte!',
        startsIn: (t) => `Beginnt in ${t}`,
        endsIn: (t) => `Endet in ${t}`,
        ended: 'Beendet',
        unitDay: 'T.',
        unitHour: 'Std.',
        unitMinute: 'Min.',
        btnSyncLegacy: 'Von Legacy-Seite synchronisieren',
        btnManualImportStr: 'Manueller Import-String',
        migNoDataFound: 'Keine Datensätze für 2026 Q2 Orion im Migrations-Payload gefunden.',
        migOverwriteConfirm: 'Bestehenden Datensatz gefunden. Mit Legacy-Daten von cyblocker.com/ingress überschreiben? WARNUNG: Dies kann nicht rückgängig gemacht werden.',
        migSuccess: 'Migration erfolgreich! Ihre Legacy-Daten wurden importiert.',
        promptManualImport: 'Fügen Sie den manuellen Export-String ein (beginnend mit AGENTSKIT_):',
        migInvalidFormatStr: 'Ungültiges Format. Der String muss mit AGENTSKIT_ beginnen',
        migBannerTitle: 'Datenmigration',
        migBannerDesc: 'Es scheint, dass Sie noch keine Daten auf Agents Kit erfasst haben. Wenn Sie Datensätze auf der Legacy-Seite haben, können Sie diese jetzt synchronisieren.',
        limitLabel: 'Limit',
    }
};

// ==================== DYNAMIC SCRIPT LOADER FOR LAZY LOADING ====================
function loadScript(url) {
    if (!window.loadedScripts) window.loadedScripts = {};
    if (window.loadedScripts[url]) {
        return Promise.resolve();
    }
    return new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = url;
        script.defer = true;
        script.onload = () => {
            window.loadedScripts[url] = true;
            resolve();
        };
        script.onerror = reject;
        document.head.appendChild(script);
    });
}

// ==================== STATE & UTILITIES ====================
const GLOBAL_STORAGE_KEY = 'ingress_planner_all_seasons';
const HIDE_OPTIONAL_TIERS_KEY = 'agentskit_hide_optional_tiers';
const EXTRA_BOUNTY_DAILY_TOKENS = 40;

function getDefaultSeasonId() {
    let seasonId = CURRENT_SEASON_ID;
    const visited = new Set();
    const now = new Date();

    while (seasonId && SEASON_DB[seasonId] && !visited.has(seasonId)) {
        visited.add(seasonId);
        const season = SEASON_DB[seasonId];
        const rule = season.autoSwitch;
        if (!rule || !rule.targetSeasonId || !SEASON_DB[rule.targetSeasonId]) {
            break;
        }

        let switchTime = null;
        if (rule.afterEventId && Array.isArray(season.activities)) {
            const evt = season.activities.find(a => a.id === rule.afterEventId);
            const endStr = evt && (evt.utcEnd || evt.localEnd);
            if (endStr) switchTime = new Date(endStr);
        } else if (rule.afterUtc) {
            switchTime = new Date(rule.afterUtc);
        }

        if (switchTime && !isNaN(switchTime.getTime()) && now >= switchTime) {
            seasonId = rule.targetSeasonId;
        } else {
            break;
        }
    }

    return seasonId;
}

let activeSeasonId = getDefaultSeasonId();
let TIERS = [];
let ACTIVITIES = [];
let SEASON_END = new Date();
let extraBountyExpanded = false;

let allSeasonsData = {};
let userData = {};

function isOptionalTiersHidden() {
    return localStorage.getItem(HIDE_OPTIONAL_TIERS_KEY) === 'true';
}

function getEffectiveTiers(season) {
    if (!season || !season.tiers) return [];
    if (!isOptionalTiersHidden()) return season.tiers;
    const filtered = season.tiers.filter(tier => !tier.optional);
    return filtered.length > 0 ? filtered : season.tiers;
}

function getTierDisplayName(tier, season) {
    if (!tier) return '';
    if (tier.nameKey) {
        const sI18n = season?.i18n?.[currentLang]?.[tier.nameKey];
        if (sI18n) return sI18n;
        const translated = t(tier.nameKey);
        if (translated !== tier.nameKey) return translated;
    }
    return tier.name;
}

function getTierShortName(tier, season) {
    if (!tier) return '';
    if (tier.shortNameKey) {
        const sI18n = season?.i18n?.[currentLang]?.[tier.shortNameKey];
        if (sI18n) return sI18n;
        const translated = t(tier.shortNameKey);
        if (translated !== tier.shortNameKey) return translated;
    }
    return getTierDisplayName(tier, season);
}

function getTierSlug(tier) {
    return tier.slug || tier.name.toLowerCase();
}

function shouldOverlayRecursionWings(tier) {
    return Boolean(tier && (tier.recursionWings || getTierSlug(tier) === 'gold_wings') && !tier.hasOwnBadgeImage);
}

function getTierVisualSlug(tier) {
    return shouldOverlayRecursionWings(tier) ? (tier.baseSlug || 'gold') : getTierSlug(tier);
}

function getTierBadgeText(tier) {
    return tier.badgeText || tier.name.charAt(0);
}

function renderTierBadgeMarkup(tier, season, size = 'md') {
    const visualSlug = getTierVisualSlug(tier);
    const tierFullLabel = getTierDisplayName(tier, season);
    const showWings = shouldOverlayRecursionWings(tier);
    const color = tier.color || 'rgba(255,255,255,0.5)';
    const isSm = size === 'sm';
    const dimClass = isSm ? 'h-6 w-6 ml-2' : 'w-10 h-10';
    const fontClass = isSm ? 'text-[10px]' : 'text-xs';

    let coreHtml = '';
    if (season.badgePath) {
        const imgSrc = `${season.badgePath}${visualSlug}_small.webp`;
        coreHtml = `<img src="${imgSrc}" class="${dimClass} mx-auto" style="filter: drop-shadow(0 0 5px ${color})" alt="${tierFullLabel}">`;
    } else {
        coreHtml = `<div class="${dimClass} rounded-full mx-auto fallback-badge font-bold ${fontClass} badge-${visualSlug}" style="filter: drop-shadow(0 0 5px ${color})">${getTierBadgeText(tier)}</div>`;
    }

    if (!showWings) {
        return coreHtml;
    }

    const wingsClass = isSm ? 'recursion-wings-badge recursion-wings-badge-sm' : 'recursion-wings-badge';
    return `<div class="${isSm ? 'relative inline-block ml-2' : 'badge-visual-wrap'}">${coreHtml.replace(' ml-2', '')}<img src="static/common/recursion_wings.png" class="${wingsClass}" alt="" aria-hidden="true"></div>`;
}

function formatTimeRemaining(ms) {
    const totalMinutes = Math.floor(ms / (1000 * 60));
    const totalHours = Math.floor(totalMinutes / 60);
    const days = Math.floor(totalHours / 24);
    const hours = totalHours % 24;
    const mins = totalMinutes % 60;

    if (days > 0) {
        return `${days}${t('unitDay')} ${hours}${t('unitHour')} ${mins}${t('unitMinute')}`;
    } else if (hours > 0) {
        return `${hours}${t('unitHour')} ${mins}${t('unitMinute')}`;
    } else {
        return `${mins}${t('unitMinute')}`;
    }
}

function loadAllSeasonsData() {
    const saved = localStorage.getItem(GLOBAL_STORAGE_KEY);
    if (saved) {
        allSeasonsData = JSON.parse(saved);
    } else {
        const seasonKey = 'ingress_planner_data_' + CURRENT_SEASON_ID;
        const legacyKey = 'ingress_orion_planner_v3';

        const seasonData = localStorage.getItem(seasonKey);
        const legacyData = localStorage.getItem(legacyKey);
        if (seasonData) {
            allSeasonsData[CURRENT_SEASON_ID] = JSON.parse(seasonData);
        }
        if (legacyData) {
            allSeasonsData['2026_q2_orion'] = JSON.parse(legacyData);
        }
        if (seasonData || legacyData) {
            localStorage.setItem(GLOBAL_STORAGE_KEY, JSON.stringify(allSeasonsData));
        }
    }
}

loadAllSeasonsData();

function updateSyncButtonVisibility() {
    const btnSync = document.getElementById('btn-sync-legacy');
    const btnManual = document.getElementById('btn-manual-import-card');
    if (!btnSync) return;

    const existingLocalData = allSeasonsData['2026_q2_orion'];
    const hasData = existingLocalData && (existingLocalData.globalTotal > 0 || Object.keys(existingLocalData.activities).length > 0);

    if (hasData) {
        btnSync.className = 'btn-outline flex items-center text-xs opacity-70';
        if (btnManual) btnManual.className = 'btn-outline flex items-center text-xs opacity-70';
    } else {
        btnSync.className = 'btn-primary flex items-center bg-green-600 hover:bg-green-700 shadow-[0_0_15px_rgba(34,197,94,0.4)]';
        if (btnManual) btnManual.className = 'btn-outline flex items-center';
    }
}

function updateBannerVisibility() {
    const banner = document.getElementById('sync-banner');
    if (!banner) return;

    const defaultSeasonId = getDefaultSeasonId();
    const isPlaceholderMode = (!defaultSeasonId || !SEASON_DB[defaultSeasonId] || new URLSearchParams(window.location.search).get('placeholder') === 'true');
    const is26q2Active = (activeSeasonId === '2026_q2_orion') && !isPlaceholderMode;

    if (!is26q2Active) {
        banner.style.display = 'none';
        return;
    }

    const existingLocalData = allSeasonsData['2026_q2_orion'];
    const hasData = existingLocalData && (existingLocalData.globalTotal > 0 || Object.keys(existingLocalData.activities).length > 0);

    if (hasData) {
        localStorage.setItem('agentskit_banner_dismissed', 'true');
    }

    const isDismissed = localStorage.getItem('agentskit_banner_dismissed') === 'true';

    if (!hasData && !isDismissed) {
        banner.style.display = 'block';
    } else {
        banner.style.display = 'none';
    }
}

window.dismissBanner = function () {
    localStorage.setItem('agentskit_banner_dismissed', 'true');
    updateBannerVisibility();
};

function init() {
    checkMigrationHash();
    initContact();
    checkHashData();
    updateSyncButtonVisibility();
    updateBannerVisibility();

    const agentInput = document.getElementById('agent-name-input');
    if (agentInput) {
        const savedAgentName = localStorage.getItem('agentskit_agent_name');
        if (savedAgentName) {
            agentInput.value = savedAgentName;
        }
        agentInput.addEventListener('input', (e) => {
            localStorage.setItem('agentskit_agent_name', e.target.value);
        });
    }

    const themeSelect = document.getElementById('card-theme-select');
    if (themeSelect) {
        const savedCardTheme = localStorage.getItem('agentskit_card_theme');
        if (savedCardTheme) {
            themeSelect.value = savedCardTheme;
        }
        themeSelect.addEventListener('change', (e) => {
            localStorage.setItem('agentskit_card_theme', e.target.value);
        });
    }

    const defaultSeasonId = getDefaultSeasonId();
    const isPlaceholderMode = (!defaultSeasonId || !SEASON_DB[defaultSeasonId] || new URLSearchParams(window.location.search).get('placeholder') === 'true');

    if (isPlaceholderMode) {
        document.getElementById('tracker-view').style.display = 'none';
        document.getElementById('placeholder-view').style.display = 'block';

        const migrationOptions = document.getElementById('migration-sync-options');
        if (migrationOptions) migrationOptions.style.display = 'none';

        document.getElementById('page-title').style.display = 'none';
        document.getElementById('page-subtitle').style.display = 'none';
        document.getElementById('footer-source').style.display = 'none';
        document.getElementById('footer-formula').style.display = 'none';
        renderPlaceholder();
    } else {
        activeSeasonId = defaultSeasonId;
        initSeason(activeSeasonId);
    }
    applyLanguage();
}

function renderPlaceholder() {
    const phSeasons = document.getElementById('ph-seasons');
    phSeasons.innerHTML = '';
    Object.values(SEASON_DB).forEach(season => {
        const btn = document.createElement('button');
        btn.className = 'btn-outline text-left py-3 px-4 flex justify-between items-center';

        let badgeHtml = '';
        if (allSeasonsData[season.id]) {
            const total = allSeasonsData[season.id].globalTotal || 0;
            const effectiveTiers = getEffectiveTiers(season);
            const earnedTier = [...effectiveTiers].reverse().find(t => total >= t.value);
            if (earnedTier) {
                badgeHtml = renderTierBadgeMarkup(earnedTier, season, 'sm');
            }
        }

        btn.innerHTML = `<div class="flex items-center text-left"><span>${season.name}</span>${badgeHtml}</div> <span class="ml-2 flex-shrink-0">→</span>`;
        btn.onclick = () => {
            activeSeasonId = season.id;
            initSeason(activeSeasonId);
        };
        phSeasons.appendChild(btn);
    });
}

window.switchSeason = function (id) {
    if (id) {
        activeSeasonId = id;
        initSeason(id);
    }
};

function getLastEventStartDate(season) {
    if (!season || !season.activities) return null;
    let latest = null;

    season.activities.forEach(act => {
        if (act.isBounty) return;

        const dateStr = act.utcStart || act.localStart || act.date;
        if (dateStr) {
            const d = new Date(dateStr);
            if (!isNaN(d.getTime())) {
                if (!latest || d > latest) {
                    latest = d;
                }
            }
        }
    });

    if (!latest) return null;

    // Safety check: Ingress seasons are quarterly (~90 days). The true final event of a season
    // always starts in the final month (within ~35 days of season.endTime).
    // If the latest known event date is earlier than that, it means Niantic has only announced
    // early/mid-season dates and the end-of-season schedule is still TBD.
    // In that case, do not prematurely unlock the card module.
    if (season.endTime) {
        const seasonEnd = new Date(season.endTime);
        if (!isNaN(seasonEnd.getTime())) {
            const daysBeforeEnd = (seasonEnd.getTime() - latest.getTime()) / (1000 * 60 * 60 * 24);
            if (daysBeforeEnd > 35) {
                return null;
            }
        }
    }

    return latest;
}

function updateCardModuleVisibility(season, totalActual) {
    const cardModule = document.getElementById('card-module');
    if (!cardModule || !season) return;

    // 1. Manual override enabled in data.js
    if (season.cardEnabled) {
        cardModule.style.display = 'block';
        return;
    }

    // 2. Condition: User reaches highest visible tier of season medal
    const effectiveTiers = getEffectiveTiers(season);
    if (effectiveTiers.length > 0) {
        const topTierValue = effectiveTiers[effectiveTiers.length - 1].value;
        if ((totalActual || 0) >= topTierValue) {
            cardModule.style.display = 'block';
            return;
        }
    }

    // 3. Condition: Start of the last event of the season (excluding daily bounties)
    const lastEventStart = getLastEventStartDate(season);
    if (lastEventStart) {
        if (new Date() >= lastEventStart) {
            cardModule.style.display = 'block';
            return;
        }
    } else if (new Date() > new Date(season.endTime)) {
        // Fallback for mock seasons with no event dates
        cardModule.style.display = 'block';
        return;
    }

    cardModule.style.display = 'none';
}

function initSeason(id) {
    activeSeasonId = id;
    extraBountyExpanded = false;
    document.getElementById('placeholder-view').style.display = 'none';
    document.getElementById('tracker-view').style.display = 'block';

    const migrationOptions = document.getElementById('migration-sync-options');
    if (migrationOptions) {
        migrationOptions.style.display = (id === '2026_q2_orion') ? 'flex' : 'none';
    }

    document.getElementById('page-title').style.display = 'block';
    document.getElementById('page-subtitle').style.display = 'block';
    document.getElementById('footer-source').style.display = 'block';
    document.getElementById('footer-formula').style.display = 'block';

    updateBannerVisibility();

    const season = SEASON_DB[id];
    TIERS = getEffectiveTiers(season);
    ACTIVITIES = season.activities;
    SEASON_END = new Date(season.endTime);

    const optToggleWrap = document.getElementById('optional-tier-toggle-wrap');
    const optToggleCheckbox = document.getElementById('toggle-optional-tiers');
    const hasOptionalTier = Boolean(season.tiers && season.tiers.some(tier => tier.optional));
    if (optToggleWrap) {
        optToggleWrap.style.display = hasOptionalTier ? 'flex' : 'none';
    }
    if (optToggleCheckbox) {
        optToggleCheckbox.checked = !isOptionalTiersHidden();
    }

    // Populate selector
    const selector = document.getElementById('season-selector');
    selector.innerHTML = '';
    if (Object.keys(SEASON_DB).length > 1) {
        Object.values(SEASON_DB).forEach(s => {
            const opt = document.createElement('option');
            opt.value = s.id;

            let displayName = s.shortName || s.name;
            if (!s.shortName) {
                const match = s.id.match(/^(\d{4})_(q\d)_(.+)$/i);
                if (match) {
                    const year = match[1];
                    const quarter = match[2].toUpperCase();
                    const nameCapitalized = match[3].charAt(0).toUpperCase() + match[3].slice(1).toLowerCase();
                    displayName = `${nameCapitalized} (${year}${quarter})`;
                }
            }
            opt.textContent = displayName;
            if (s.id === id) opt.selected = true;
            selector.appendChild(opt);
        });
        selector.style.display = 'inline-block';
    } else {
        selector.style.display = 'none';
    }

    updateCardModuleVisibility(season, (allSeasonsData[id] && allSeasonsData[id].globalTotal) || 0);

    if (!allSeasonsData[id]) {
        allSeasonsData[id] = { globalTotal: 0, activities: {} };
    }
    userData = allSeasonsData[id];

    document.getElementById('global-total-actual').value = userData.globalTotal || 0;
    renderProgressBarUI(season);
    applyLanguage();
    renderTable();
    calculate();
}

window.toggleOptionalTiers = function (show) {
    localStorage.setItem(HIDE_OPTIONAL_TIERS_KEY, show ? 'false' : 'true');
    const season = SEASON_DB[activeSeasonId];
    if (!season) return;
    renderProgressBarUI(season);
    calculate();
};

function renderProgressBarUI(season) {
    const badgeContainer = document.getElementById('badge-container');
    const progressContainer = document.getElementById('progress-bar-container');

    badgeContainer.innerHTML = '';
    Array.from(progressContainer.querySelectorAll('.badge-marker')).forEach(m => m.remove());

    TIERS = getEffectiveTiers(season);
    if (!TIERS || TIERS.length === 0) return;
    const maxTierValue = TIERS[TIERS.length - 1].value;

    TIERS.forEach((tier, index) => {
        const isLast = index === TIERS.length - 1;
        const pct = (tier.value / maxTierValue) * 100;

        const div = document.createElement('div');
        div.className = 'absolute text-center transition-all duration-300 badge-item';
        div.style.left = pct + '%';
        div.style.transform = isLast ? 'translateX(-100%)' : 'translateX(-50%)';
        div.style.top = '0';

        const formatValue = tier.value >= 1000 ? (tier.value / 1000) + 'k' : tier.value;
        const tierLabel = getTierShortName(tier, season);
        const badgeHtml = renderTierBadgeMarkup(tier, season, 'md');

        div.innerHTML = `
            ${badgeHtml}
            <span class="text-[10px] whitespace-nowrap mt-2 block">${tierLabel} (${formatValue})</span>
        `;
        badgeContainer.appendChild(div);

        const marker = document.createElement('div');
        marker.className = 'badge-marker';
        marker.style.left = pct + '%';
        progressContainer.insertBefore(marker, document.getElementById('main-progress-bar'));
    });
}

// core.js language buttons register handlers, here we just define applyLanguage
window.applyLanguage = function () {
    const langMap = { zh: 'zh-CN', en: 'en', ja: 'ja' };
    document.documentElement.lang = langMap[currentLang] || currentLang;

    const isPlaceholder = document.getElementById('placeholder-view').style.display === 'block';
    if (isPlaceholder) {
        document.getElementById('ph-title').textContent = t('phTitle');
        document.getElementById('ph-desc').textContent = t('phDesc');
    }

    document.getElementById('page-title').textContent = t('pageTitle');
    document.getElementById('page-subtitle').textContent = t('pageSubtitle');
    document.getElementById('label-input-total').textContent = t('inputTotal');
    document.getElementById('global-total-actual').placeholder = t('inputPlaceholder');
    document.getElementById('label-input-hint').textContent = t('inputHint');
    document.getElementById('label-planned-range').textContent = t('plannedRange');
    document.getElementById('label-next-tier').textContent = t('nextTierLabel');

    document.getElementById('th-activity').textContent = t('thActivity');
    document.getElementById('th-max').textContent = t('thMax');
    document.getElementById('th-planned').textContent = t('thPlanned');
    document.getElementById('th-actual').textContent = t('thActual');
    document.getElementById('th-updated').textContent = t('thUpdated');

    document.getElementById('footer-source').textContent = t('footerSource');
    document.getElementById('footer-formula').textContent = t('footerFormula');
    document.getElementById('label-contact').textContent = t('contactMe');

    document.getElementById('text-migration').textContent = t('textMigration');
    document.getElementById('btn-share-url').textContent = t('btnShareUrl');
    document.getElementById('btn-export-json').textContent = t('btnExportJson');
    document.getElementById('btn-import-json').textContent = t('btnImportJson');
    document.getElementById('modal-share-title').textContent = t('modalShareTitle');
    document.getElementById('modal-share-desc').textContent = t('modalShareDesc');
    document.getElementById('btn-close-modal').textContent = t('btnClose');
    document.getElementById('btn-copy-url').textContent = t('btnCopy');

    document.getElementById('text-card-module').textContent = t('textCardModule');
    document.getElementById('agent-name-input').placeholder = t('agentPlaceholder');
    document.getElementById('opt-theme-default').textContent = t('optThemeDefault');
    document.getElementById('opt-theme-res').textContent = t('optThemeRes');
    document.getElementById('opt-theme-enl').textContent = t('optThemeEnl');
    document.getElementById('btn-generate-card').querySelector('span').textContent = t('btnGenerateCard');

    document.getElementById('modal-card-title').textContent = t('modalCardTitle');
    document.getElementById('modal-card-desc').textContent = t('modalCardDesc');
    document.getElementById('btn-close-card').textContent = t('btnClose');

    document.getElementById('ctl-bounties').textContent = t('statBounties');
    document.getElementById('ctl-ifs').textContent = t('statIFS');
    document.getElementById('ctl-events').textContent = t('statEvents');
    const hasShardStormOnly = ACTIVITIES.some(a => a.id === 'shard_storm') && !ACTIVITIES.some(a => a.id === 'anomaly');
    document.getElementById('ctl-anomaly').textContent = hasShardStormOnly ? t('statShardStorm') : t('statAnomaly');

    const optToggleLabel = document.getElementById('optional-tier-toggle-label');
    if (optToggleLabel) optToggleLabel.textContent = t('optionalTierToggle');
    const optToggleTooltip = document.getElementById('optional-tier-tooltip');
    if (optToggleTooltip) optToggleTooltip.setAttribute('data-tooltip', t('optionalTierTooltip'));

    const elBannerTitle = document.getElementById('mig-banner-title'); if (elBannerTitle) elBannerTitle.textContent = t('migBannerTitle');
    const elBannerDesc = document.getElementById('mig-banner-desc'); if (elBannerDesc) elBannerDesc.textContent = t('migBannerDesc');
    const elBtnSyncBanner = document.getElementById('btn-sync-legacy-banner'); if (elBtnSyncBanner) elBtnSyncBanner.textContent = t('btnSyncLegacy');
    const elBtnManualBanner = document.getElementById('btn-manual-import-banner'); if (elBtnManualBanner) elBtnManualBanner.textContent = t('btnManualImportStr');

    const elBtnSyncLegacy = document.getElementById('btn-sync-legacy'); if (elBtnSyncLegacy) elBtnSyncLegacy.querySelector('span').textContent = t('btnSyncLegacy');

    const elBtnManualCard = document.getElementById('btn-manual-import-card-text'); if (elBtnManualCard) elBtnManualCard.textContent = t('btnManualImportStr');

    if (isPlaceholder) {
        document.title = t('phTitle');
    } else {
        const titleText = t('pageTitle');
        const formattedWords = titleText.split(' ').map(w => {
            if (!w) return w;
            return w.charAt(0).toUpperCase() + w.slice(1).toLowerCase();
        });
        document.title = 'Ingress ' + formattedWords.join(' ');
    }

    if (!isPlaceholder && SEASON_DB[activeSeasonId]) {
        renderProgressBarUI(SEASON_DB[activeSeasonId]);
    }
    renderTable();
    calculate();
};

function getRemainingBountyDays() {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const bountyAct = ACTIVITIES.find(act => act.isBounty);
    if (!bountyAct) return 0;

    const bountyStart = bountyAct.localStart ? new Date(bountyAct.localStart) : null;
    const bountyEnd = bountyAct.localEnd ? new Date(bountyAct.localEnd) : SEASON_END;

    let calcStart = tomorrow;
    if (bountyStart && calcStart < bountyStart) {
        calcStart = bountyStart;
    }

    if (calcStart > bountyEnd) return 0;
    const diffDays = Math.ceil((bountyEnd - calcStart) / (1000 * 60 * 60 * 24));
    return Math.max(0, diffDays);
}

function getRemainingBountyPotential() {
    const bountyAct = ACTIVITIES.find(act => act.isBounty);
    if (!bountyAct) return 0;
    const dailyMax = bountyAct.dailyMax || 80;
    return getRemainingBountyDays() * dailyMax;
}

function getMaxExtraBountyDays() {
    const bountyAct = ACTIVITIES.find(act => act.isBounty);
    if (!bountyAct) return 0;

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const bountyStart = bountyAct.localStart ? new Date(bountyAct.localStart) : null;
    const bountyEnd = bountyAct.localEnd ? new Date(bountyAct.localEnd) : SEASON_END;

    if (today > bountyEnd) return 0;
    if (bountyStart && today < bountyStart) {
        return getRemainingBountyDays();
    }
    const totalSeasonDays = bountyStart
        ? Math.ceil((bountyEnd - bountyStart) / (1000 * 60 * 60 * 24))
        : getRemainingBountyDays() + 1;
    return Math.min(totalSeasonDays, getRemainingBountyDays() + 1);
}

function getExtraBountyDays() {
    const raw = parseInt(userData.extraBountyDays, 10) || 0;
    return Math.min(Math.max(0, raw), getMaxExtraBountyDays());
}

function getExtraBountyPotential() {
    return getExtraBountyDays() * EXTRA_BOUNTY_DAILY_TOKENS;
}

function initContact() {
    const el = document.getElementById('email-link');
    if (!el) return;
    const parts = [105, 110, 103, 114, 101, 115, 115, 64, 99, 121, 98, 108, 111, 99, 107, 101, 114, 46, 99, 111, 109];
    const email = parts.map(c => String.fromCharCode(c)).join('');
    el.href = 'mailto:' + email;
    el.textContent = email;
}

function renderTable() {
    const tbody = document.getElementById('activity-body');
    if (!tbody) return;
    tbody.innerHTML = '';
    const potential = getRemainingBountyPotential();

    const bountyAct = ACTIVITIES.find(a => a.isBounty);
    const dailyMax = bountyAct ? (bountyAct.dailyMax || 80) : 80;

    let otherActualSum = 0;
    ACTIVITIES.forEach(act => {
        if (!act.isBounty) {
            otherActualSum += (userData.activities[act.id]?.actual || 0);
        }
    });

    const calculatedBounty = Math.max(0, (userData.globalTotal || 0) - otherActualSum);

    ACTIVITIES.forEach(act => {
        const stored = userData.activities[act.id] || { planned: 0, actual: 0, lastUpdate: '-' };
        const row = document.createElement('tr');
        row.className = 'border-t border-slate-800 hover:bg-slate-800/30 transition-colors';

        let plannedInput = '';
        let actualInput = '';
        let hint = '';

        let displayDesc = '';
        let tooltipHTML = '';
        if (act.descKey) {
            if (act.isBounty) {
                displayDesc += `<div class="text-xs text-slate-400 mb-1">${t(act.descKey)}</div>`;
            } else {
                tooltipHTML = `
                    <span class="info-tooltip-trigger relative inline-block cursor-help text-slate-500 hover:text-slate-300 transition-colors ml-1.5 align-middle" data-tooltip="${t(act.descKey).replace(/"/g, '&quot;')}">
                        <svg class="w-3.5 h-3.5 fill-current" viewBox="0 0 20 20">
                            <path d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clip-rule="evenodd" fill-rule="evenodd"></path>
                        </svg>
                    </span>
                `;
            }
        }
        if (act.utcStart && act.utcEnd) {
            const start = new Date(act.utcStart);
            const end = new Date(act.utcEnd);
            const now = new Date();
            const fmt = { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit', hour12: false };
            const timeStr = `${start.toLocaleString([], fmt)} - ${end.toLocaleString([], fmt)} (${t('localTime')})`;

            let statusBadge = '';
            if (now < start) {
                const diff = start - now;
                statusBadge = `<div class="mt-1 text-xs text-cyan-400 font-semibold uppercase tracking-wider">${t('startsIn')(formatTimeRemaining(diff))}</div>`;
            } else if (now < end) {
                const diff = end - now;
                statusBadge = `<div class="mt-1 text-xs text-amber-400 font-semibold uppercase tracking-wider animate-pulse">${t('endsIn')(formatTimeRemaining(diff))}</div>`;
            } else {
                statusBadge = `<div class="mt-1 text-xs text-rose-500 font-semibold uppercase tracking-wider opacity-70">${t('ended')}</div>`;
            }
            displayDesc += `<div class="text-xs text-slate-500 font-mono mt-0.5">${timeStr}</div>${statusBadge}`;
        } else if (act.dateTba) {
            displayDesc += `<div class="text-xs text-slate-500 font-mono mt-0.5">${t('dateTba')}</div>`;
        }

        if (act.isBounty) {
            plannedInput = `<span class="text-slate-600 italic text-sm">${t('seeRange')}</span>`;
            actualInput = `
                <div class="flex flex-col">
                    <span class="text-green-400 font-mono font-bold text-lg">${calculatedBounty}</span>
                    <div class="text-[10px] text-slate-500 mt-1">${t('daysCompleted')(Math.floor(calculatedBounty / dailyMax))}</div>
                </div>
            `;
            const maxExtraDays = getMaxExtraBountyDays();
            const extraDays = getExtraBountyDays();
            const extraPotential = getExtraBountyPotential();
            if (extraDays > 0) {
                hint = `<div class="bounty-hint">${t('bountyHintWithExtra')(potential, extraPotential, extraDays, potential + extraPotential)}</div>`;
            } else {
                hint = `<div class="bounty-hint">${t('bountyHint')(potential)}</div>`;
            }
            if (maxExtraDays > 0 || extraDays > 0) {
                if (extraBountyExpanded || extraDays > 0) {
                    hint += `
                        <div id="extra-bounty-panel" class="mt-2 p-2 rounded-lg bg-slate-800/60 border border-slate-700/70 flex flex-wrap items-center gap-2 text-xs text-slate-300">
                            <label for="input-extra-bounty-days" class="text-slate-400">${t('extraBountyLabel')}:</label>
                            <input type="number" id="input-extra-bounty-days" min="0" max="${maxExtraDays}" value="${extraDays}"
                                   aria-label="${t('extraBountyLabel')}"
                                   oninput="updateExtraBountyDays(this.value, false, '${activeSeasonId}')"
                                   onchange="updateExtraBountyDays(this.value, true, '${activeSeasonId}')">
                            <span class="text-slate-400">/ ${maxExtraDays} ${t('extraBountyDaysUnit')}</span>
                            <span id="extra-bounty-bonus-preview" class="text-amber-400 font-mono">+${extraPotential} tokens</span>
                            <button type="button" id="btn-reset-extra-bounties" onclick="resetExtraBountyDays()" class="text-[11px] text-slate-400 hover:text-rose-400 ml-auto cursor-pointer">${extraDays > 0 ? t('extraBountyReset') : t('extraBountyHide')}</button>
                        </div>
                    `;
                } else {
                    hint += `
                        <div class="mt-1.5">
                            <button type="button" id="btn-toggle-extra-bounties" onclick="toggleExtraBountyPanel()" class="text-[11px] text-slate-500 hover:text-blue-400 transition-colors cursor-pointer">${t('extraBountyToggle')}</button>
                        </div>
                    `;
                }
            }
        } else if (act.type === 'binary') {
            const plannedChecked = stored.planned === act.max ? 'checked' : '';
            const actualChecked = stored.actual === act.max ? 'checked' : '';
            plannedInput = `
                <div class="flex items-center justify-center h-full">
                    <label class="custom-checkbox-container">
                        <input type="checkbox" ${plannedChecked}
                               aria-label="${t(act.nameKey)} (${t('thPlanned')})"
                               onchange="updateBinaryValue('${act.id}', 'planned', this.checked, ${act.max})">
                        <span class="checkmark"></span>
                    </label>
                </div>
            `;
            actualInput = `
                <div class="flex items-center justify-center h-full">
                    <label class="custom-checkbox-container">
                        <input type="checkbox" ${actualChecked}
                               aria-label="${t(act.nameKey)} (${t('thActual')})"
                               onchange="updateBinaryValue('${act.id}', 'actual', this.checked, ${act.max})">
                        <span class="checkmark"></span>
                    </label>
                </div>
            `;
        } else if (act.type === 'incremental') {
            const incs = act.increments || act.presets || [3000, 5000];
            const plannedPills = incs.map(inc => {
                const label = (inc >= 1000) ? `+${inc / 1000}k` : `+${inc}`;
                return `<button type="button" class="preset-pill" onclick="incrementValue('${act.id}', 'planned', ${inc}, ${act.max})">${label}</button>`;
            }).join('') + `<button type="button" class="preset-pill preset-pill-reset" onclick="updateValue('${act.id}', 'planned', 0)">Reset</button>`;

            const actualPills = incs.map(inc => {
                const label = (inc >= 1000) ? `+${inc / 1000}k` : `+${inc}`;
                return `<button type="button" class="preset-pill" onclick="incrementValue('${act.id}', 'actual', ${inc}, ${act.max})">${label}</button>`;
            }).join('') + `<button type="button" class="preset-pill preset-pill-reset" onclick="updateValue('${act.id}', 'actual', 0)">Reset</button>`;

            plannedInput = `
                <div class="flex flex-col gap-1 items-stretch">
                    <input type="number" min="0" max="${act.max}" value="${stored.planned}" 
                           aria-label="${t(act.nameKey)} (${t('thPlanned')})"
                           onchange="updateValue('${act.id}', 'planned', this.value)"
                           id="input-planned-${act.id}">
                    <div class="flex flex-wrap gap-1.5 justify-start mt-1">
                        ${plannedPills}
                    </div>
                </div>
            `;
            actualInput = `
                <div class="flex flex-col gap-1 items-stretch">
                    <input type="number" min="0" max="${act.max}" value="${stored.actual}" 
                           aria-label="${t(act.nameKey)} (${t('thActual')})"
                           onchange="updateValue('${act.id}', 'actual', this.value)"
                           id="input-actual-${act.id}">
                    <div class="flex flex-wrap gap-1.5 justify-start mt-1">
                        ${actualPills}
                    </div>
                </div>
            `;
        } else if (act.type === 'presets' || act.presets) {
            const presets = act.presets || [0, act.max];
            const plannedPills = presets.map(p => {
                const label = p === 0 ? '0' : (p >= 1000 ? (p / 1000) + 'k' : p);
                return `<button type="button" class="preset-pill" onclick="updateValue('${act.id}', 'planned', ${p})">${label}</button>`;
            }).join('');
            const actualPills = presets.map(p => {
                const label = p === 0 ? '0' : (p >= 1000 ? (p / 1000) + 'k' : p);
                return `<button type="button" class="preset-pill" onclick="updateValue('${act.id}', 'actual', ${p})">${label}</button>`;
            }).join('');

            plannedInput = `
                <div class="flex flex-col gap-1 items-stretch">
                    <input type="number" min="0" max="${act.max}" value="${stored.planned}" 
                           aria-label="${t(act.nameKey)} (${t('thPlanned')})"
                           onchange="updateValue('${act.id}', 'planned', this.value)"
                           id="input-planned-${act.id}">
                    <div class="flex flex-wrap gap-1.5 justify-start mt-1">
                        ${plannedPills}
                    </div>
                </div>
            `;
            actualInput = `
                <div class="flex flex-col gap-1 items-stretch">
                    <input type="number" min="0" max="${act.max}" value="${stored.actual}" 
                           aria-label="${t(act.nameKey)} (${t('thActual')})"
                           onchange="updateValue('${act.id}', 'actual', this.value)"
                           id="input-actual-${act.id}">
                    <div class="flex flex-wrap gap-1.5 justify-start mt-1">
                        ${actualPills}
                    </div>
                </div>
            `;
        } else {
            plannedInput = `
                <input type="number" min="0" max="${act.max}" value="${stored.planned}" 
                       aria-label="${t(act.nameKey)} (${t('thPlanned')})"
                       onchange="updateValue('${act.id}', 'planned', this.value)"
                       id="input-planned-${act.id}">
            `;
            actualInput = `
                <input type="number" min="0" max="${act.max}" value="${stored.actual}" 
                       aria-label="${t(act.nameKey)} (${t('thActual')})"
                       onchange="updateValue('${act.id}', 'actual', this.value)"
                       id="input-actual-${act.id}">
            `;
        }

        const displayMax = (act.id === 'anomaly') ? t('max_anomaly') : act.max;

        row.innerHTML = `
            <td class="p-4">
                <div class="font-semibold text-slate-200 text-sm sm:text-base flex items-center gap-1">${t(act.nameKey)}${tooltipHTML}</div>
                <div class="show-on-narrow text-xs text-slate-400 font-mono mt-0.5">${t('limitLabel')}: ${displayMax}</div>
                <div class="text-xs text-slate-500">${displayDesc}</div>
                ${hint}
            </td>
            <td class="p-4 text-slate-400 font-mono text-xs sm:text-sm hide-on-narrow">${displayMax}</td>
            <td class="p-4">${plannedInput}</td>
            <td class="p-4">${actualInput}</td>
            <td class="p-4 hide-on-mobile">
                <div id="time-${act.id}" class="timestamp font-mono">${stored.lastUpdate}</div>
            </td>
        `;
        tbody.appendChild(row);
    });
}

window.updateGlobalTotal = function (val) {
    userData.globalTotal = parseInt(val) || 0;
    saveAndRefresh();
};

window.updateValue = function (id, type, value) {
    if (!userData.activities[id]) {
        userData.activities[id] = { planned: 0, actual: 0, lastUpdate: '-' };
    }

    userData.activities[id][type] = parseInt(value) || 0;

    const now = new Date();
    userData.activities[id].lastUpdate = now.toLocaleDateString() + ' ' + now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    saveAndRefresh();
};

window.updateBinaryValue = function (id, type, checked, max) {
    window.updateValue(id, type, checked ? max : 0);
};

window.incrementValue = function (id, type, increment, max) {
    if (!userData.activities[id]) {
        userData.activities[id] = { planned: 0, actual: 0, lastUpdate: '-' };
    }
    const current = userData.activities[id][type] || 0;
    const val = Math.min(max, Math.max(0, current + increment));
    window.updateValue(id, type, val);
};

window.toggleExtraBountyPanel = function () {
    extraBountyExpanded = true;
    renderTable();
    const input = document.getElementById('input-extra-bounty-days');
    if (input) input.focus();
};

window.updateExtraBountyDays = function (val, shouldRerender, targetSeasonId) {
    if (targetSeasonId && targetSeasonId !== activeSeasonId) return;
    const maxExtraDays = getMaxExtraBountyDays();
    const parsed = parseInt(val, 10);
    const clamped = isNaN(parsed) ? 0 : Math.min(maxExtraDays, Math.max(0, parsed));
    userData.extraBountyDays = clamped;
    allSeasonsData[activeSeasonId] = userData;
    localStorage.setItem(GLOBAL_STORAGE_KEY, JSON.stringify(allSeasonsData));

    if (shouldRerender) {
        if (clamped === 0) extraBountyExpanded = false;
        renderTable();
        calculate();
        return;
    }

    const input = document.getElementById('input-extra-bounty-days');
    if (input && !isNaN(parsed) && parsed !== clamped) {
        input.value = clamped;
    }
    const bonus = clamped * EXTRA_BOUNTY_DAILY_TOKENS;
    const previewEl = document.getElementById('extra-bounty-bonus-preview');
    if (previewEl) {
        previewEl.textContent = `+${bonus} tokens`;
    }
    const resetBtn = document.getElementById('btn-reset-extra-bounties');
    if (resetBtn) {
        resetBtn.textContent = clamped > 0 ? t('extraBountyReset') : t('extraBountyHide');
    }
    const freePotential = getRemainingBountyPotential();
    const hintEl = document.querySelector('.bounty-hint');
    if (hintEl) {
        hintEl.textContent = clamped > 0
            ? t('bountyHintWithExtra')(freePotential, bonus, clamped, freePotential + bonus)
            : t('bountyHint')(freePotential);
    }
    calculate();
};

window.resetExtraBountyDays = function () {
    userData.extraBountyDays = 0;
    extraBountyExpanded = false;
    saveAndRefresh();
};

function saveAndRefresh() {
    allSeasonsData[activeSeasonId] = userData;
    localStorage.setItem(GLOBAL_STORAGE_KEY, JSON.stringify(allSeasonsData));
    renderTable();
    calculate();
}

function calculate() {
    let totalActual = userData.globalTotal || 0;
    const currentSeason = SEASON_DB[activeSeasonId];
    if (currentSeason) {
        updateCardModuleVisibility(currentSeason, totalActual);
    }
    const effectiveTiers = getEffectiveTiers(currentSeason);
    TIERS = effectiveTiers;

    let otherPlannedSum = 0;

    ACTIVITIES.forEach(act => {
        if (!act.isBounty) {
            const stored = userData.activities[act.id] || { planned: 0, actual: 0 };
            let valToUse = stored.planned;

            const now = new Date();
            const hasEnded = act.utcEnd && now > new Date(act.utcEnd);

            if (stored.actual > stored.planned || hasEnded) {
                valToUse = stored.actual;
            }

            otherPlannedSum += valToUse;
        }
    });

    const potential = getRemainingBountyPotential() + getExtraBountyPotential();

    let otherActualSum = 0;
    ACTIVITIES.forEach(act => { if (!act.isBounty) otherActualSum += (userData.activities[act.id]?.actual || 0); });
    const currentBountyActual = Math.max(0, totalActual - otherActualSum);

    const plannedMin = otherPlannedSum + currentBountyActual;
    const plannedMax = plannedMin + potential;

    const rangeEl = document.getElementById('planned-total-range');
    if (rangeEl) rangeEl.innerText = `${plannedMin.toLocaleString()} - ${plannedMax.toLocaleString()}`;

    let nextTier = effectiveTiers.find(t => t.value > totalActual);
    const nextDiffEl = document.getElementById('next-tier-diff');
    if (nextDiffEl) {
        if (!nextTier) {
            nextDiffEl.innerText = 'MAX';
            const topTier = effectiveTiers[effectiveTiers.length - 1];
            const topTierName = topTier ? getTierDisplayName(topTier, currentSeason) : '';
            document.getElementById('next-tier-name').innerText = topTierName ? t('reachedTier')(topTierName) : t('reachedPlatinum');
            nextDiffEl.className = 'text-3xl font-bold accent-green';
        } else {
            const diff = nextTier.value - totalActual;
            nextDiffEl.innerText = diff.toLocaleString();
            document.getElementById('next-tier-name').innerText = t('toTier')(getTierDisplayName(nextTier, currentSeason));
            nextDiffEl.className = 'text-3xl font-bold accent-purple';
        }
    }

    const plannedStatusEl = document.getElementById('planned-status');
    if (plannedStatusEl) {
        let plannedTierMax = [...effectiveTiers].reverse().find(tier => tier.value <= plannedMax);
        plannedStatusEl.innerText = plannedTierMax ? t('maxTierForecast')(getTierDisplayName(plannedTierMax, currentSeason)) : t('noTierForecast');
    }

    const mainProgressEl = document.getElementById('main-progress-bar');
    if (mainProgressEl) {
        const maxTierValue = effectiveTiers.length > 0 ? effectiveTiers[effectiveTiers.length - 1].value : 25000;
        const progressPercent = Math.min((totalActual / maxTierValue) * 100, 100);
        mainProgressEl.style.width = progressPercent + '%';
    }

    const cardMotivationEl = document.getElementById('card-motivation');
    if (cardMotivationEl) {
        let earnedTier = [...effectiveTiers].reverse().find(t => totalActual >= t.value);
        if (earnedTier) {
            cardMotivationEl.innerHTML = t('motivationBadge')(getTierDisplayName(earnedTier, currentSeason)) + ' 🎉';
        } else {
            cardMotivationEl.innerHTML = t('motivationNormal');
        }
    }
}

// ==================== MIGRATION & SHARING ====================
let qrcode = null;

function getSharePayload() {
    const cleanedSeasons = {};
    Object.keys(allSeasonsData).forEach(sid => {
        const sData = allSeasonsData[sid];
        if (!sData) return;
        const hasTotal = sData.globalTotal > 0;
        const hasExtraBounty = (sData.extraBountyDays || 0) > 0;
        const hasActivities = Object.keys(sData.activities || {}).some(actId => {
            const act = sData.activities[actId];
            return act && ((act.planned || 0) > 0 || (act.actual || 0) > 0);
        });
        if (hasTotal || hasActivities || hasExtraBounty) {
            const cleanedAct = {};
            if (sData.activities) {
                Object.keys(sData.activities).forEach(actId => {
                    const act = sData.activities[actId];
                    if (act && ((act.planned || 0) > 0 || (act.actual || 0) > 0)) {
                        cleanedAct[actId] = {
                            planned: act.planned || 0,
                            actual: act.actual || 0
                        };
                        if (act.lastUpdate && act.lastUpdate !== '-') {
                            cleanedAct[actId].lastUpdate = act.lastUpdate;
                        }
                    }
                });
            }
            cleanedSeasons[sid] = {
                globalTotal: sData.globalTotal || 0,
                activities: cleanedAct
            };
            if (hasExtraBounty) {
                cleanedSeasons[sid].extraBountyDays = sData.extraBountyDays;
            }
        }
    });

    const payload = {
        v: 4,
        currentSeasonId: activeSeasonId,
        lang: currentLang,
        agentName: localStorage.getItem('agentskit_agent_name') || '',
        cardTheme: localStorage.getItem('agentskit_card_theme') || 'theme-default',
        allSeasons: cleanedSeasons
    };
    if (isOptionalTiersHidden()) {
        payload.hideOptionalTiers = true;
    }
    return payload;
}

window.showShareModal = async function () {
    if (typeof LZString === 'undefined') {
        await loadScript('https://cdnjs.cloudflare.com/ajax/libs/lz-string/1.5.0/lz-string.min.js');
    }
    if (typeof QRCode === 'undefined') {
        await loadScript('https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js');
    }

    const data = getSharePayload();
    const jsonStr = JSON.stringify(data);
    const compressedData = LZString.compressToEncodedURIComponent(jsonStr);
    const url = window.location.origin + window.location.pathname + '#data=' + compressedData;

    document.getElementById('share-url').textContent = url;
    document.getElementById('shareModal').style.display = 'block';

    if (qrcode) {
        qrcode.clear();
        qrcode.makeCode(url);
    } else {
        qrcode = new QRCode(document.getElementById("qrcode"), {
            text: url,
            width: 200,
            height: 200,
            colorDark: "#0f172a",
            colorLight: "#ffffff",
            correctLevel: QRCode.CorrectLevel.M
        });
    }
};

window.closeModal = function (id) {
    document.getElementById(id).style.display = 'none';
};

window.copyShareUrl = function () {
    const url = document.getElementById('share-url').textContent;
    navigator.clipboard.writeText(url).then(() => {
        alert(t('copySuccess'));
    });
};

window.exportDataToFile = async function () {
    const data = getSharePayload();
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ingress_all_seasons_${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
};

window.importDataFromFile = function (event) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function (e) {
        try {
            const data = JSON.parse(e.target.result);
            processImport(data);
        } catch (err) {
            alert(t('invalidData'));
        }
    };
    reader.readAsText(file);
    event.target.value = '';
};

async function checkHashData() {
    const hash = window.location.hash;
    if (hash.startsWith('#data=')) {
        const dataStr = hash.substring(6);
        try {
            if (typeof LZString === 'undefined') {
                await loadScript('https://cdnjs.cloudflare.com/ajax/libs/lz-string/1.5.0/lz-string.min.js');
            }
            let jsonStr = LZString.decompressFromEncodedURIComponent(dataStr);

            if (!jsonStr) {
                try {
                    jsonStr = decodeURIComponent(escape(atob(dataStr)));
                } catch (e) {
                    jsonStr = null;
                }
            }

            if (jsonStr) {
                const data = JSON.parse(jsonStr);
                window.history.replaceState(null, null, window.location.pathname);

                if (confirm(t('syncConfirm'))) {
                    processImport(data);
                }
            }
        } catch (err) {
            console.error('Failed to parse hash data', err);
        }
    }
}

async function checkMigrationHash() {
    const hash = window.location.hash;
    if (hash.startsWith('#migration=')) {
        const dataStr = hash.substring(11);
        try {
            if (typeof LZString === 'undefined') {
                await loadScript('https://cdnjs.cloudflare.com/ajax/libs/lz-string/1.5.0/lz-string.min.js');
            }
            let jsonStr = LZString.decompressFromEncodedURIComponent(dataStr);
            if (jsonStr) {
                const data = JSON.parse(jsonStr);
                handleMigrationData(data);
            }
        } catch (err) {
            console.error('Failed to parse migration data', err);
        }
    }
}

function handleMigrationData(data) {
    let legacyOrionData = null;
    if (data && data.allSeasons && data.allSeasons['2026_q2_orion']) {
        legacyOrionData = data.allSeasons['2026_q2_orion'];
    } else if (data && data.planner && data.seasonId === '2026_q2_orion') {
        legacyOrionData = data.planner;
    } else if (data && data.currentSeasonId === '2026_q2_orion' && data.allSeasons) {
        legacyOrionData = data.allSeasons['2026_q2_orion'];
    }

    if (!legacyOrionData) {
        alert(t('migNoDataFound'));
        window.history.replaceState(null, null, window.location.pathname);
        return;
    }

    const existingLocalData = allSeasonsData['2026_q2_orion'];
    let shouldImport = true;

    if (existingLocalData && (existingLocalData.globalTotal > 0 || Object.keys(existingLocalData.activities).length > 0)) {
        shouldImport = confirm(t('migOverwriteConfirm'));
    }

    if (shouldImport) {
        allSeasonsData['2026_q2_orion'] = legacyOrionData;
        localStorage.setItem(GLOBAL_STORAGE_KEY, JSON.stringify(allSeasonsData));
        alert(t('migSuccess'));
    }

    window.history.replaceState(null, null, window.location.pathname);
    window.location.reload();
}

window.manualImportData = async function () {
    const input = prompt(t('promptManualImport'));
    if (input && input.startsWith("AGENTSKIT_")) {
        const dataStr = input.substring(10);
        try {
            if (typeof LZString === 'undefined') {
                await loadScript('https://cdnjs.cloudflare.com/ajax/libs/lz-string/1.5.0/lz-string.min.js');
            }
            let jsonStr = LZString.decompressFromEncodedURIComponent(dataStr);
            if (jsonStr) {
                const data = JSON.parse(jsonStr);
                handleMigrationData(data);
            } else {
                alert(t('invalidData'));
            }
        } catch (err) {
            alert(t('invalidData'));
        }
    } else if (input) {
        alert(t('migInvalidFormatStr'));
    }
};

// ==================== CARD GENERATION ====================
window.generateCard = async function () {
    const agentName = document.getElementById('agent-name-input').value.trim() || 'UNKNOWN AGENT';
    const theme = document.getElementById('card-theme-select').value;

    const btn = document.getElementById('btn-generate-card');
    const originalText = btn.querySelector('span').textContent;
    btn.querySelector('span').textContent = '...';
    btn.disabled = true;

    // Lazy load html2canvas if not present
    if (typeof html2canvas === 'undefined') {
        try {
            await loadScript('https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js');
        } catch (err) {
            console.error("Failed to load html2canvas", err);
            alert("Failed to load card generator library.");
            btn.querySelector('span').textContent = originalText;
            btn.disabled = false;
            return;
        }
    }

    // Populate template
    const template = document.getElementById('card-template');
    template.className = theme;

    document.getElementById('ct-title-l1').textContent = t('pageSubtitle');
    const cardTitle = t('cardTitle');
    document.getElementById('ct-title-l2').textContent = (cardTitle !== 'cardTitle') ? cardTitle : t('pageTitle');
    document.getElementById('ct-footer-text').textContent = `GENERATED BY ${t('pageTitle').toUpperCase()}`;

    document.getElementById('ct-agent').textContent = agentName;

    const total = userData.globalTotal || 0;
    document.getElementById('ct-score').textContent = total.toLocaleString();

    const currentSeason = SEASON_DB[activeSeasonId];
    const effectiveTiers = getEffectiveTiers(currentSeason);
    let earnedTier = [...effectiveTiers].reverse().find(t => total >= t.value);
    const badgeWrap = document.getElementById('ct-badge-wrap');
    const badgeImg = document.getElementById('ct-badge');
    const badgeFallback = document.getElementById('ct-badge-fallback');
    const badgeWings = document.getElementById('ct-badge-wings');
    const congratsMsg = document.getElementById('ct-congrats');

    const waitImg = (el) => new Promise((resolve) => {
        if (!el || !el.getAttribute('src') || el.complete) {
            resolve();
            return;
        }
        el.onload = resolve;
        el.onerror = resolve;
    });

    let imgLoadPromise = Promise.resolve();

    if (earnedTier) {
        const prefix = currentSeason.badgePath || '';
        const visualSlug = getTierVisualSlug(earnedTier);
        const showWings = shouldOverlayRecursionWings(earnedTier);
        const tierLabel = getTierDisplayName(earnedTier, currentSeason);
        const waits = [];

        if (badgeWrap) badgeWrap.style.display = 'inline-flex';
        if (prefix) {
            badgeImg.src = `${prefix}${visualSlug}.webp`;
            badgeImg.style.display = 'block';
            if (badgeFallback) {
                badgeFallback.className = 'card-badge-fallback';
                badgeFallback.style.display = 'none';
            }
            waits.push(waitImg(badgeImg));
        } else {
            badgeImg.style.display = 'none';
            if (badgeFallback) {
                badgeFallback.className = `card-badge-fallback fallback-badge badge-${visualSlug}`;
                badgeFallback.textContent = getTierBadgeText(earnedTier);
                badgeFallback.style.display = 'inline-flex';
            }
        }
        if (badgeWings) {
            if (showWings) {
                badgeWings.src = 'static/common/recursion_wings_lg.png';
                badgeWings.style.display = 'block';
                waits.push(waitImg(badgeWings));
            } else {
                badgeWings.style.display = 'none';
            }
        }
        imgLoadPromise = waits.length > 0 ? Promise.all(waits) : Promise.resolve();
        congratsMsg.textContent = t('congratsCardMsg')(tierLabel);
        congratsMsg.style.display = 'block';
    } else {
        if (badgeWrap) badgeWrap.style.display = 'none';
        badgeImg.style.display = 'none';
        if (badgeFallback) badgeFallback.style.display = 'none';
        if (badgeWings) badgeWings.style.display = 'none';
        congratsMsg.style.display = 'none';
    }

    const hasShardStormOnly = ACTIVITIES.some(a => a.id === 'shard_storm') && !ACTIVITIES.some(a => a.id === 'anomaly');
    let stats = {
        ifs: { a: 0, p: 0 },
        bounties: { a: 0, p: 0 },
        events: { a: 0, p: 0 },
        anomaly: { a: 0, p: 0 }
    };

    ACTIVITIES.forEach(act => {
        const actual = userData.activities[act.id]?.actual || 0;
        const planned = userData.activities[act.id]?.planned || 0;

        if (act.id.startsWith('ifs')) {
            stats.ifs.a += actual;
            stats.ifs.p += planned;
        } else if (act.isBounty) {
            stats.bounties.p = act.max + getExtraBountyPotential();
        } else if (act.id === 'anomaly' || (hasShardStormOnly && act.id === 'shard_storm')) {
            stats.anomaly.a += actual;
            stats.anomaly.p += planned;
        } else {
            stats.events.a += actual;
            stats.events.p += planned;
        }
    });

    let otherActualSum = stats.ifs.a + stats.events.a + stats.anomaly.a;
    stats.bounties.a = Math.max(0, total - otherActualSum);

    function formatStatHTML(a, p, isBounty = false) {
        if (p > 0) {
            const pct = Math.round((a / p) * 100);
            const pctText = isBounty ? t('bountyComplete')(pct) : t('pctComplete')(pct);
            return `${a.toLocaleString()}<div class="stat-pct">${pctText}</div>`;
        }
        return a.toLocaleString();
    }

    document.getElementById('ct-bounties').innerHTML = formatStatHTML(stats.bounties.a, stats.bounties.p, true);
    document.getElementById('ct-ifs').innerHTML = formatStatHTML(stats.ifs.a, stats.ifs.p);
    document.getElementById('ct-events').innerHTML = formatStatHTML(stats.events.a, stats.events.p);
    document.getElementById('ct-anomaly').innerHTML = formatStatHTML(stats.anomaly.a, stats.anomaly.p);

    try {
        await imgLoadPromise;
        await new Promise(r => setTimeout(r, 50));
        const canvas = await html2canvas(template, {
            scale: 2,
            backgroundColor: null,
            logging: false,
            useCORS: true
        });

        const imgData = canvas.toDataURL('image/png');
        const container = document.getElementById('card-preview-container');
        container.innerHTML = `<img src="${imgData}" alt="Orion Card">`;

        document.getElementById('cardModal').style.display = 'block';
    } catch (err) {
        console.error("Card generation failed", err);
        alert("Generation failed. Please try again.");
    } finally {
        btn.querySelector('span').textContent = originalText;
        btn.disabled = false;
    }
};

function processImport(data) {
    if (data && (data.allSeasons || data.planner)) {
        let importedSeasons = {};

        if (data.allSeasons) {
            importedSeasons = data.allSeasons;
        } else if (data.planner) {
            const defaultSeasonId = getDefaultSeasonId();
            const sid = data.seasonId || defaultSeasonId;
            if (sid !== defaultSeasonId) {
                if (!confirm(t('wrongSeason')(sid))) return;
            }
            importedSeasons[sid] = data.planner;
        }

        Object.keys(importedSeasons).forEach(sid => {
            allSeasonsData[sid] = importedSeasons[sid];
        });

        if (data.lang && I18N[data.lang]) {
            currentLang = data.lang;
            localStorage.setItem('agentskit_lang', currentLang);
        }

        if (data.agentName !== undefined) {
            localStorage.setItem('agentskit_agent_name', data.agentName);
            const agentInput = document.getElementById('agent-name-input');
            if (agentInput) agentInput.value = data.agentName;
        }

        if (data.cardTheme !== undefined) {
            localStorage.setItem('agentskit_card_theme', data.cardTheme);
            const themeSelect = document.getElementById('card-theme-select');
            if (themeSelect) themeSelect.value = data.cardTheme;
        }

        if (data.hideOptionalTiers !== undefined) {
            localStorage.setItem(HIDE_OPTIONAL_TIERS_KEY, data.hideOptionalTiers ? 'true' : 'false');
        }

        localStorage.setItem(GLOBAL_STORAGE_KEY, JSON.stringify(allSeasonsData));

        if (data.currentSeasonId && SEASON_DB[data.currentSeasonId]) {
            activeSeasonId = data.currentSeasonId;
        }

        initSeason(activeSeasonId);
        alert(t('migSuccess'));
    } else {
        alert(t('invalidData'));
    }
}

// Initialize application
init();
