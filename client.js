window.__ModuleLoader__.load({
  id: '@local/dsh-atlas',
  factory(require) {
    const React = require('react');
    const h = React.createElement;
    const { useState, useEffect, useMemo, useCallback, useRef } = React;

    const NS = 'atlas';
    const ID = '@local/dsh-atlas';
    const KIND = 'atlas';
    const STORAGE_KEY = 'dsh.atlas.prompts.v1';

    const zh = {
      title: 'Atlas',
      shortTitle: 'Atlas',
      description: '会话大纲与 Prompt 词库',
      outline: '大纲',
      prompts: '词库',
      outlineEmpty: '发送消息后，这里会自动生成会话大纲。',
      outlineUnavailable: '当前 DSH 配置未启用会话大纲投影，暂时无法使用大纲。',
      showingLatest: '显示最近 {count} 轮',
      untitledTurn: '未命名的轮次',
      searchPlaceholder: '搜索词条…',
      newPrompt: '新建词条',
      titlePlaceholder: '词条标题',
      contentPlaceholder: '提示词内容，支持 {{变量名}}',
      tagsPlaceholder: '标签，用逗号分隔',
      save: '保存',
      cancel: '取消',
      insert: '插入',
      copy: '复制',
      edit: '编辑',
      delete: '删除',
      confirmDelete: '确认删除',
      copied: '已复制',
      inserted: '已插入输入框',
      insertFailed: '输入框当前不可用，请使用“复制”。',
      copyFailed: '复制失败，请手动选择文本',
      saved: '已保存',
      savedMemoryOnly: '已保存在内存中，本地存储不可用。',
      deleted: '已删除',
      fillVariables: '填写变量',
      openPanel: '打开 Atlas 面板',
      promptsEmpty: '还没有词条，点击“新建词条”创建。',
      noResults: '没有匹配的词条。',
      untitled: '未命名词条',
      navigationLoading: '正在跳转…',
      navigationFailed: '无法跳转到该轮次，请重试。',
      navigationHandoff: '已交给 DSH 轮次导航，正在打开对话。',
      jumped: '已跳转到该轮次。',
      navigationRetry: '重试',
      viewInChat: '查看对话',
      jumpCollapsed: '已跳转并收起侧栏。',
      showMore: '显示更多',
      clearAll: '清空词条',
      confirmClear: '确认清空',
      memoryOnly: '本地存储不可用，词条仅在内存中保留。',
      storageCorrupt: '本地词条数据无法读取，已保留原数据。可清空后重建。',
      resetInvalid: '清空无效数据',
      libraryUpdated: '词条已从其他窗口同步。',
      localOnly: '词条保存在当前 DSH 来源的浏览器本地存储中，同源窗口共享；未加密，也不按账号隔离。',
    };

    const en = {
      title: 'Atlas',
      shortTitle: 'Atlas',
      description: 'Session outline and prompt library',
      outline: 'Outline',
      prompts: 'Prompts',
      outlineEmpty: 'Send a message and the session outline will appear here.',
      outlineUnavailable: 'Session outline is unavailable in this DSH configuration.',
      showingLatest: 'Showing the latest {count} turns',
      untitledTurn: 'Untitled turn',
      searchPlaceholder: 'Search prompts…',
      newPrompt: 'New prompt',
      titlePlaceholder: 'Prompt title',
      contentPlaceholder: 'Prompt content; use {{variable}} for values',
      tagsPlaceholder: 'Tags, separated by commas',
      save: 'Save',
      cancel: 'Cancel',
      insert: 'Insert',
      copy: 'Copy',
      edit: 'Edit',
      delete: 'Delete',
      confirmDelete: 'Confirm delete',
      copied: 'Copied',
      inserted: 'Inserted into composer',
      insertFailed: 'The composer is unavailable. Use Copy instead.',
      copyFailed: 'Copy failed; select the text manually',
      saved: 'Saved',
      savedMemoryOnly: 'Saved in memory; local storage is unavailable.',
      deleted: 'Deleted',
      fillVariables: 'Fill in variables',
      openPanel: 'Open Atlas panel',
      promptsEmpty: 'No prompts yet. Choose “New prompt” to create one.',
      noResults: 'No matching prompts.',
      untitled: 'Untitled prompt',
      navigationLoading: 'Jumping…',
      navigationFailed: 'Could not jump to this turn. Try again.',
      navigationHandoff: 'Handed off to DSH turn navigation; opening the chat.',
      jumped: 'Jumped to the turn.',
      navigationRetry: 'Retry',
      viewInChat: 'View in chat',
      jumpCollapsed: 'Jumped and collapsed the sidebar.',
      showMore: 'Show more',
      clearAll: 'Clear all',
      confirmClear: 'Confirm clear',
      memoryOnly: 'Local storage is unavailable; prompts stay in memory only.',
      storageCorrupt: 'Stored prompts could not be read. The original data is preserved; clear it to rebuild.',
      resetInvalid: 'Clear invalid data',
      libraryUpdated: 'Prompts updated from another window.',
      localOnly: 'Prompts stay in this DSH origin’s browser local storage, shared by same-origin windows. They are not encrypted or account-scoped.',
    };

    const css = `
.dsh-atlas, .dsh-atlas * { box-sizing: border-box; }
.dsh-atlas {
  position: relative; display: flex; flex-direction: column; height: 100%; min-height: 0;
  color: var(--dsw-alias-label-primary);
  background: var(--dsw-alias-bg-layer-1);
  font-family: var(--dsw-font-family); font-size: inherit; line-height: 1.45;
}
.dsh-atlas-header { flex: none; padding: 12px 12px 8px; border-bottom: var(--dsh-hairline-width, .5px) solid var(--dsw-alias-border-l3); }
.dsh-atlas-title-row { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.dsh-atlas-title { display: flex; align-items: center; gap: 8px; font-size: 1.08em; font-weight: 600; }
.dsh-atlas-title svg { flex: none; }
.dsh-atlas-tabs { display: flex; gap: 4px; margin-top: 10px; padding: 3px; border-radius: var(--dsw-radius-md); background: var(--dsw-alias-bg-layer-2); }
.dsh-atlas-tabs button {
  flex: 1; min-width: 0; padding: 6px 10px; border: 0; border-radius: var(--dsw-radius-sm);
  color: var(--dsw-alias-label-secondary); background: transparent; font: inherit; cursor: pointer;
}
.dsh-atlas-tabs button[aria-selected="true"] { color: var(--dsw-alias-label-primary); background: var(--dsw-alias-bg-layer-1); box-shadow: var(--dsw-elevation-panel); }
.dsh-atlas-body { flex: 1; min-height: 0; display: flex; flex-direction: column; }
.dsh-atlas-scroll { flex: 1; min-height: 0; overflow: auto; overscroll-behavior: contain; }
.dsh-atlas-outline { display: flex; flex-direction: column; gap: 4px; padding: 8px; }
.dsh-atlas-outline-item {
  display: flex; gap: 10px; width: 100%; padding: 9px 10px; border: 0; border-radius: var(--dsw-radius-md);
  color: inherit; background: transparent; font: inherit; text-align: left; cursor: pointer;
}
.dsh-atlas-outline-item:hover { background: var(--dsw-alias-bg-layer-2); }
.dsh-atlas-turn { flex: none; min-width: 28px; padding-top: 2px; color: var(--dsw-alias-label-tertiary); font-size: .85em; font-variant-numeric: tabular-nums; }
.dsh-atlas-outline-copy { min-width: 0; display: flex; flex-direction: column; gap: 3px; }
.dsh-atlas-prompt { overflow: hidden; color: var(--dsw-alias-label-primary); font-weight: 500; text-overflow: ellipsis; white-space: nowrap; }
.dsh-atlas-response {
  display: -webkit-box; overflow: hidden; color: var(--dsw-alias-label-secondary); font-size: .92em;
  -webkit-box-orient: vertical; -webkit-line-clamp: 2;
}
.dsh-atlas-empty { display: grid; place-items: center; min-height: 140px; padding: 24px; color: var(--dsw-alias-label-tertiary); text-align: center; }
.dsh-atlas-toolbar { flex: none; display: flex; flex-wrap: wrap; gap: 8px; padding: 8px; border-bottom: var(--dsh-hairline-width, .5px) solid var(--dsw-alias-border-l3); }
.dsh-atlas-search, .dsh-atlas-input, .dsh-atlas-textarea {
  width: 100%; min-width: 0; border: var(--dsh-hairline-width, .5px) solid var(--dsw-alias-border-l3); border-radius: var(--dsw-radius-sm);
  color: var(--dsw-alias-label-primary); background: var(--dsw-alias-bg-layer-1); font: inherit;
}
.dsh-atlas-search { flex: 1; padding: 7px 9px; }
.dsh-atlas-input { padding: 7px 9px; }
.dsh-atlas-textarea { min-height: 150px; padding: 8px 9px; line-height: 1.5; resize: vertical; }
.dsh-atlas-search::placeholder, .dsh-atlas-input::placeholder, .dsh-atlas-textarea::placeholder { color: var(--dsw-alias-label-tertiary); }
.dsh-atlas button:focus-visible, .dsh-atlas input:focus-visible, .dsh-atlas textarea:focus-visible {
  outline: var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary)); outline-offset: 1px;
}
.dsh-atlas-primary, .dsh-atlas-button, .dsh-atlas-mini {
  border: var(--dsh-hairline-width, .5px) solid var(--dsw-alias-border-l3); border-radius: var(--dsw-radius-sm); font: inherit; cursor: pointer;
}
.dsh-atlas-primary { padding: 7px 11px; color: var(--dsw-alias-label-primary); background: var(--dsw-alias-state-business-tertiary); border-color: transparent; }
.dsh-atlas-button { padding: 7px 11px; color: var(--dsw-alias-label-secondary); background: var(--dsw-alias-bg-layer-1); }
.dsh-atlas-mini { padding: 3px 7px; color: var(--dsw-alias-label-secondary); background: transparent; font-size: .85em; }
.dsh-atlas-primary:hover, .dsh-atlas-button:hover, .dsh-atlas-mini:hover { color: var(--dsw-alias-label-primary); background: var(--dsw-alias-bg-layer-2); }
.dsh-atlas-danger { color: var(--dsw-alias-state-error-primary); }
.dsh-atlas button:disabled { opacity: .5; cursor: default; }
.dsh-atlas-editor, .dsh-atlas-variables { display: flex; flex-direction: column; gap: 8px; margin: 8px; padding: 10px; border: var(--dsh-hairline-width, .5px) solid var(--dsw-alias-border-l3); border-radius: var(--dsw-radius-md); background: var(--dsw-alias-bg-layer-2); }
.dsh-atlas-editor-actions { display: flex; justify-content: flex-end; gap: 8px; }
.dsh-atlas-variables-title { font-weight: 600; }
.dsh-atlas-variable-row { display: grid; grid-template-columns: minmax(64px, 30%) 1fr; align-items: center; gap: 8px; color: var(--dsw-alias-label-secondary); }
.dsh-atlas-prompts { display: flex; flex-direction: column; gap: 8px; padding: 8px; }
.dsh-atlas-prompt-card { padding: 10px; border: var(--dsh-hairline-width, .5px) solid var(--dsw-alias-border-l3); border-radius: var(--dsw-radius-md); background: var(--dsw-alias-bg-layer-1); }
.dsh-atlas-prompt-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 8px; }
.dsh-atlas-prompt-title { min-width: 0; overflow: hidden; font-weight: 600; text-overflow: ellipsis; white-space: nowrap; }
.dsh-atlas-prompt-actions { flex: none; display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 2px; }
.dsh-atlas-prompt-content {
  margin-top: 7px; overflow: hidden; color: var(--dsw-alias-label-secondary); font-size: .92em;
  white-space: pre-wrap; word-break: break-word; display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 5;
}
.dsh-atlas-tags { display: flex; flex-wrap: wrap; gap: 4px; margin-top: 8px; }
.dsh-atlas-tag { padding: 2px 6px; border-radius: var(--dsw-radius-sm); color: var(--dsw-alias-label-secondary); background: var(--dsw-alias-bg-layer-2); font-size: .85em; }
.dsh-atlas-local-note { padding: 10px 12px 14px; color: var(--dsw-alias-label-tertiary); font-size: .85em; }
.dsh-atlas-notice { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin: 8px; padding: 8px 10px; border-radius: var(--dsw-radius-md); color: var(--dsw-alias-label-secondary); background: var(--dsw-alias-bg-layer-2); font-size: .92em; }
.dsh-atlas-notice button { flex: none; }
.dsh-atlas-more { display: block; width: calc(100% - 16px); margin: 8px; padding: 7px 10px; border: var(--dsh-hairline-width, .5px) solid var(--dsw-alias-border-l3); border-radius: var(--dsw-radius-sm); color: var(--dsw-alias-label-secondary); background: transparent; font: inherit; cursor: pointer; }
.dsh-atlas-more:hover { color: var(--dsw-alias-label-primary); background: var(--dsw-alias-bg-layer-2); }
.dsh-atlas-status {
  position: absolute; left: 50%; bottom: 14px; z-index: 2; max-width: calc(100% - 24px); padding: 6px 10px;
  border-radius: var(--dsw-radius-md); color: var(--dsw-alias-label-primary); background: var(--dsw-alias-bg-layer-2);
  box-shadow: var(--dsw-elevation-panel); font-size: .92em; transform: translateX(-50%); pointer-events: none;
}
.dsh-atlas-open {
  display: inline-flex; flex: none; align-items: center; gap: 6px; height: 28px; padding: 0 10px; white-space: nowrap;
  border: var(--dsh-hairline-width, .5px) solid var(--dsw-alias-border-l3); border-radius: var(--dsw-radius-sm);
  color: var(--dsw-alias-label-secondary); background: var(--dsw-alias-bg-layer-2); font: inherit; font-size: .92em; cursor: pointer;
}
.dsh-atlas-open:hover { color: var(--dsw-alias-label-primary); background: var(--dsw-alias-state-business-tertiary); }
.dsh-atlas-open:focus-visible { outline: var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary)); outline-offset: 1px; }
`;

    function AtlasGlyph({ size = 18 }) {
      return h('svg', {
        width: size, height: size, viewBox: '0 0 24 24', fill: 'none', 'aria-hidden': true,
        style: { display: 'block', flex: 'none' },
      },
        h('path', { d: 'M6 3.5h8.5L19 8v12.5H6z', stroke: 'currentColor', strokeWidth: 1.5, strokeLinejoin: 'round' }),
        h('path', { d: 'M14 3.5V8h5M9 12h7M9 15.5h7M9 19h4', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round' }),
      );
    }

    function readPromptLibrary() {
      let storage;
      try {
        storage = window.localStorage;
      } catch (_error) {
        return { prompts: [], mode: 'unavailable' };
      }
      try {
        const raw = storage.getItem(STORAGE_KEY);
        if (raw === null) return { prompts: [], mode: 'ok' };
        const parsed = JSON.parse(raw);
        if (!Array.isArray(parsed) || !parsed.every((item) => item && typeof item.id === 'string' && typeof item.content === 'string')) {
          return { prompts: [], mode: 'corrupt' };
        }
        return {
          prompts: parsed.map((item) => ({
            id: item.id,
            title: typeof item.title === 'string' ? item.title : '',
            content: item.content,
            tags: Array.isArray(item.tags) ? item.tags.filter((tag) => typeof tag === 'string') : [],
            createdAt: typeof item.createdAt === 'string' ? item.createdAt : '',
            updatedAt: typeof item.updatedAt === 'string' ? item.updatedAt : '',
          })),
          mode: 'ok',
        };
      } catch (_error) {
        return { prompts: [], mode: 'corrupt' };
      }
    }

    function savePrompts(prompts) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(prompts));
        return true;
      } catch (_error) {
        return false;
      }
    }

    function clearStoredPrompts() {
      try {
        localStorage.removeItem(STORAGE_KEY);
        return true;
      } catch (_error) {
        return false;
      }
    }

    function mergePromptLibraries(local, stored, removedIds = new Set()) {
      const storedById = new Map(stored.map((prompt) => [prompt.id, prompt]));
      const localIds = new Set(local.map((prompt) => prompt.id));
      const merged = [];
      for (const prompt of local) {
        if (removedIds.has(prompt.id)) continue;
        const other = storedById.get(prompt.id);
        merged.push(other !== undefined && (other.updatedAt ?? '') > (prompt.updatedAt ?? '') ? other : prompt);
      }
      for (const prompt of stored) {
        if (localIds.has(prompt.id) || removedIds.has(prompt.id)) continue;
        merged.push(prompt);
      }
      return merged;
    }

    function extractVariables(content) {
      const variables = [];
      const pattern = /\{\{\s*([a-zA-Z0-9_\u4e00-\u9fff.-]+)\s*\}\}/g;
      let match;
      while ((match = pattern.exec(content)) !== null) {
        if (!variables.includes(match[1])) variables.push(match[1]);
      }
      return variables;
    }

    function substituteVariables(content, values) {
      return content.replace(/\{\{\s*([a-zA-Z0-9_\u4e00-\u9fff.-]+)\s*\}\}/g, (_match, name) => values[name] ?? '');
    }

    function waitFor(predicate, timeoutMs = 4000, intervalMs = 80) {
      return new Promise((resolve) => {
        const started = Date.now();
        const tick = () => {
          const value = predicate();
          if (value !== null && value !== undefined && value !== false) return resolve(value);
          if (Date.now() - started >= timeoutMs) return resolve(null);
          setTimeout(tick, intervalMs);
        };
        tick();
      });
    }

    function findTurnRail(sessionId) {
      const root = document.querySelector(`[data-conversation-session="${sessionId}"]`);
      if (root === null) return null;
      const navigations = root.querySelectorAll('nav[aria-label]');
      for (const navigation of navigations) {
        if (navigation.getClientRects().length === 0) continue;
        const button = navigation.querySelector('button[data-index][aria-label]');
        if (button !== null && /\d/.test(button.getAttribute('aria-label') ?? '')) return navigation;
      }
      return null;
    }

    function railItemHeight(rail) {
      const first = rail.querySelector('button[data-index="0"]');
      const second = rail.querySelector('button[data-index="1"]');
      if (first !== null && second !== null) {
        const delta = second.getBoundingClientRect().top - first.getBoundingClientRect().top;
        if (delta > 0) return delta;
      }
      return 10;
    }

    function findVisibleTurnElement(sessionId, turn) {
      const root = document.querySelector(`[data-conversation-session="${sessionId}"]`);
      if (root === null) return null;
      const scroller = root.querySelector('[data-conversation-scroll]') ?? root;
      const matches = scroller.querySelectorAll(`[data-chat-turn="${turn}"]`);
      for (const element of matches) {
        if (element.closest('[hidden]') !== null || element.getClientRects().length === 0) continue;
        return element;
      }
      return null;
    }

    async function copyText(text) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (_error) {
        return false;
      }
    }

    function AtlasPanel({ useTabInfo, useOutline, inputActions, sessionId, navigateToTurn, collapseSidebar, t }) {
      const { fullscreen } = useTabInfo();
      const tabId = React.useId();
      const [initialLibrary] = useState(readPromptLibrary);
      const [tab, setTab] = useState('outline');
      const [prompts, setPrompts] = useState(initialLibrary.prompts);
      const [storageMode, setStorageMode] = useState(initialLibrary.mode);
      const [query, setQuery] = useState('');
      const [editing, setEditing] = useState(null);
      const [variablePrompt, setVariablePrompt] = useState(null);
      const [status, setStatus] = useState('');
      const [confirmDeleteId, setConfirmDeleteId] = useState(null);
      const [confirmClear, setConfirmClear] = useState(false);
      const [navigation, setNavigation] = useState({ status: 'idle', entry: null });
      const navigationSeq = useRef(0);
      const deletedIdsRef = useRef(new Set());
      const [outlineLimit, setOutlineLimit] = useState(100);
      const [promptLimit, setPromptLimit] = useState(50);
      const projected = useOutline();
      const outline = Array.isArray(projected) ? projected : [];
      const outlineUnavailable = projected === null || projected === undefined;
      const visibleOutline = outline.slice(-outlineLimit);

      useEffect(() => {
        const onStorage = (event) => {
          if (event.key !== STORAGE_KEY) return;
          const next = readPromptLibrary();
          setStorageMode(next.mode);
          if (next.mode === 'ok') {
            setPrompts((current) => mergePromptLibraries(current, next.prompts, deletedIdsRef.current));
            setStatus(t('libraryUpdated'));
          }
        };
        window.addEventListener('storage', onStorage);
        return () => window.removeEventListener('storage', onStorage);
      }, [t]);

      useEffect(() => {
        if (status === '') return;
        const timer = setTimeout(() => setStatus(''), 1800);
        return () => clearTimeout(timer);
      }, [status]);

      useEffect(() => {
        setConfirmDeleteId(null);
        setConfirmClear(false);
      }, [query, tab]);

      const filteredPrompts = useMemo(() => {
        const normalized = query.trim().toLowerCase();
        if (normalized === '') return prompts;
        return prompts.filter((prompt) => `${prompt.title}\n${prompt.content}\n${prompt.tags.join(' ')}`.toLowerCase().includes(normalized));
      }, [prompts, query]);
      const visiblePrompts = filteredPrompts.slice(0, promptLimit);

      const commitPrompts = useCallback((next, removedIds = []) => {
        for (const id of removedIds) deletedIdsRef.current.add(id);
        if (storageMode === 'corrupt') {
          setPrompts(next);
          return false;
        }
        let merged = next;
        if (storageMode === 'ok') {
          const latest = readPromptLibrary();
          if (latest.mode === 'corrupt') {
            setStorageMode('corrupt');
            setPrompts(next);
            return false;
          }
          if (latest.mode === 'ok') merged = mergePromptLibraries(next, latest.prompts, deletedIdsRef.current);
        }
        setPrompts(merged);
        const saved = savePrompts(merged);
        if (!saved) setStorageMode('unavailable');
        return saved;
      }, [storageMode]);

      const handleNavigate = useCallback(async (entry) => {
        const sequence = ++navigationSeq.current;
        setNavigation({ status: 'loading', entry });
        const result = await navigateToTurn(entry);
        if (sequence !== navigationSeq.current) return;
        if (result?.ok === true) {
          setNavigation({ status: 'idle', entry: null });
          if (result.method === 'rail') {
            if (fullscreen) collapseSidebar();
            setStatus(t('navigationHandoff'));
          } else if (fullscreen) {
            collapseSidebar();
            setStatus(t('jumpCollapsed'));
          } else {
            setStatus(t('jumped'));
          }
          return;
        }
        setNavigation({ status: 'error', entry });
      }, [navigateToTurn, fullscreen, collapseSidebar, t]);

      const handleTabKeyDown = (event) => {
        if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
        event.preventDefault();
        const next = tab === 'outline' ? 'prompts' : 'outline';
        setTab(next);
        requestAnimationFrame(() => document.getElementById(`${tabId}-${next}-tab`)?.focus());
      };

      const clearAll = () => {
        if (!confirmClear) {
          setConfirmClear(true);
          return;
        }
        setConfirmClear(false);
        setPrompts([]);
        setPromptLimit(50);
        deletedIdsRef.current.clear();
        const cleared = clearStoredPrompts();
        if (!cleared) setStorageMode('unavailable');
        else setStorageMode('ok');
        setStatus(t('deleted'));
      };

      const resetInvalid = () => {
        const cleared = clearStoredPrompts();
        if (!cleared) {
          setStorageMode('unavailable');
          return;
        }
        setStorageMode('ok');
        setPrompts([]);
        deletedIdsRef.current.clear();
        setStatus(t('deleted'));
      };

      const insertText = useCallback((text) => {
        if (text === '') return;
        let inserted = false;
        try {
          if (inputActions?.captureInsertion && inputActions?.insertText) {
            inserted = inputActions.insertText(text, inputActions.captureInsertion()) === true;
          }
        } catch (_error) {
          inserted = false;
        }
        if (inserted) {
          setStatus(t('inserted'));
          return;
        }
        setStatus(t('insertFailed'));
      }, [inputActions, t]);

      const requestInsert = useCallback((prompt) => {
        const variables = extractVariables(prompt.content);
        if (variables.length === 0) {
          insertText(prompt.content);
          return;
        }
        setVariablePrompt({
          prompt,
          variables,
          values: Object.fromEntries(variables.map((name) => [name, ''])),
        });
      }, [insertText]);

      const confirmVariables = () => {
        if (variablePrompt === null) return;
        const text = substituteVariables(variablePrompt.prompt.content, variablePrompt.values);
        setVariablePrompt(null);
        insertText(text);
      };

      const startNew = () => {
        setVariablePrompt(null);
        setEditing({ id: null, title: '', content: '', tags: '' });
      };

      const startEdit = (prompt) => {
        setVariablePrompt(null);
        setEditing({ id: prompt.id, title: prompt.title, content: prompt.content, tags: prompt.tags.join(', ') });
      };

      const saveEditing = () => {
        if (editing === null) return;
        const content = editing.content.trim();
        if (content === '') return;
        const title = editing.title.trim() || t('untitled');
        const tags = editing.tags.split(/[,，]/).map((tag) => tag.trim()).filter(Boolean);
        const now = new Date().toISOString();
        const next = editing.id !== null
          ? prompts.map((prompt) => prompt.id === editing.id ? { ...prompt, title, content, tags, updatedAt: now } : prompt)
          : [{
            id: `prompt-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
            title,
            content,
            tags,
            createdAt: now,
            updatedAt: now,
          }, ...prompts];
        const saved = commitPrompts(next);
        setEditing(null);
        setStatus(saved ? t('saved') : t('savedMemoryOnly'));
      };

      const deletePrompt = (id) => {
        if (confirmDeleteId !== id) {
          setConfirmDeleteId(id);
          return;
        }
        commitPrompts(prompts.filter((prompt) => prompt.id !== id), [id]);
        setConfirmDeleteId(null);
        setStatus(t('deleted'));
      };

      const renderEditor = () => h('div', { className: 'dsh-atlas-editor' },
        h('input', {
          className: 'dsh-atlas-input', value: editing.title, 'aria-label': t('titlePlaceholder'),
          placeholder: t('titlePlaceholder'), onChange: (event) => setEditing({ ...editing, title: event.target.value }),
        }),
        h('textarea', {
          className: 'dsh-atlas-textarea', value: editing.content, 'aria-label': t('contentPlaceholder'),
          placeholder: t('contentPlaceholder'), onChange: (event) => setEditing({ ...editing, content: event.target.value }), autoFocus: true,
        }),
        h('input', {
          className: 'dsh-atlas-input', value: editing.tags, 'aria-label': t('tagsPlaceholder'),
          placeholder: t('tagsPlaceholder'), onChange: (event) => setEditing({ ...editing, tags: event.target.value }),
        }),
        h('div', { className: 'dsh-atlas-editor-actions' },
          h('button', { type: 'button', className: 'dsh-atlas-primary', onClick: saveEditing, disabled: editing.content.trim() === '' }, t('save')),
          h('button', { type: 'button', className: 'dsh-atlas-button', onClick: () => setEditing(null) }, t('cancel')),
        ),
      );

      const renderVariables = () => h('div', { className: 'dsh-atlas-variables' },
        h('div', { className: 'dsh-atlas-variables-title' }, t('fillVariables')),
        variablePrompt.variables.map((name, index) => h('label', { key: name, className: 'dsh-atlas-variable-row' },
          h('span', null, name),
          h('input', {
            className: 'dsh-atlas-input', value: variablePrompt.values[name] ?? '', autoFocus: index === 0,
            onChange: (event) => setVariablePrompt((previous) => previous === null ? previous : {
              ...previous, values: { ...previous.values, [name]: event.target.value },
            }),
          }),
        )),
        h('div', { className: 'dsh-atlas-editor-actions' },
          h('button', { type: 'button', className: 'dsh-atlas-primary', onClick: confirmVariables }, t('insert')),
          h('button', { type: 'button', className: 'dsh-atlas-button', onClick: () => setVariablePrompt(null) }, t('cancel')),
        ),
      );

      const renderPromptList = () => {
        if (filteredPrompts.length === 0) {
          return h('div', { className: 'dsh-atlas-empty' }, prompts.length === 0 ? t('promptsEmpty') : t('noResults'));
        }
        return h(React.Fragment, null,
          h('div', { className: 'dsh-atlas-prompts' },
            visiblePrompts.map((prompt) => h('div', { key: prompt.id, className: 'dsh-atlas-prompt-card' },
              h('div', { className: 'dsh-atlas-prompt-head' },
                h('span', { className: 'dsh-atlas-prompt-title', title: prompt.title }, prompt.title),
                h('div', { className: 'dsh-atlas-prompt-actions' },
                  h('button', { type: 'button', className: 'dsh-atlas-mini', onClick: () => requestInsert(prompt), title: t('insert') }, t('insert')),
                  h('button', {
                    type: 'button', className: 'dsh-atlas-mini', title: t('copy'),
                    onClick: () => copyText(prompt.content).then((copied) => setStatus(copied ? t('copied') : t('copyFailed'))),
                  }, t('copy')),
                  h('button', { type: 'button', className: 'dsh-atlas-mini', onClick: () => startEdit(prompt), title: t('edit') }, t('edit')),
                  h('button', {
                    type: 'button', className: 'dsh-atlas-mini dsh-atlas-danger', onClick: () => deletePrompt(prompt.id), title: t('delete'),
                  }, confirmDeleteId === prompt.id ? t('confirmDelete') : t('delete')),
                ),
              ),
              h('div', { className: 'dsh-atlas-prompt-content' }, prompt.content),
              prompt.tags.length === 0 ? null : h('div', { className: 'dsh-atlas-tags' }, prompt.tags.map((tag) => h('span', { key: tag, className: 'dsh-atlas-tag' }, tag))),
            )),
          ),
          visiblePrompts.length < filteredPrompts.length
            ? h('button', { type: 'button', className: 'dsh-atlas-more', onClick: () => setPromptLimit((count) => count + 50) }, t('showMore'))
            : null,
        );
      };

      return h('div', { className: 'dsh-atlas', 'data-dsh-atlas': true, 'data-session-id': sessionId },
        h('style', null, css),
        h('div', { className: 'dsh-atlas-header' },
          h('div', { className: 'dsh-atlas-title-row' },
            h('div', { className: 'dsh-atlas-title' }, h(AtlasGlyph), h('span', null, t('title'))),
            fullscreen ? h('button', { type: 'button', className: 'dsh-atlas-mini', onClick: collapseSidebar }, t('viewInChat')) : null,
          ),
          h('div', { className: 'dsh-atlas-tabs', role: 'tablist', onKeyDown: handleTabKeyDown },
            h('button', {
              type: 'button', role: 'tab', id: `${tabId}-outline-tab`, 'aria-controls': `${tabId}-outline-panel`,
              'aria-selected': tab === 'outline', tabIndex: tab === 'outline' ? 0 : -1, onClick: () => setTab('outline'),
            }, t('outline')),
            h('button', {
              type: 'button', role: 'tab', id: `${tabId}-prompts-tab`, 'aria-controls': `${tabId}-prompts-panel`,
              'aria-selected': tab === 'prompts', tabIndex: tab === 'prompts' ? 0 : -1, onClick: () => setTab('prompts'),
            }, t('prompts')),
          ),
        ),
        h('div', {
          className: 'dsh-atlas-body', role: 'tabpanel', id: `${tabId}-${tab}-panel`, 'aria-labelledby': `${tabId}-${tab}-tab`,
        },
          tab === 'outline'
            ? h('div', { className: 'dsh-atlas-scroll' },
              navigation.status !== 'idle' ? h('div', { className: 'dsh-atlas-notice', role: 'status' },
                h('span', null, navigation.status === 'loading' ? t('navigationLoading') : t('navigationFailed')),
                navigation.status === 'error' && navigation.entry !== null
                  ? h('button', { type: 'button', className: 'dsh-atlas-mini', onClick: () => handleNavigate(navigation.entry) }, t('navigationRetry'))
                  : null,
              ) : null,
              outlineUnavailable
                ? h('div', { className: 'dsh-atlas-empty' }, t('outlineUnavailable'))
                : outline.length === 0
                  ? h('div', { className: 'dsh-atlas-empty' }, t('outlineEmpty'))
                  : h(React.Fragment, null,
                    outline.length > outlineLimit ? h('div', { className: 'dsh-atlas-local-note' }, t('showingLatest', { count: outlineLimit })) : null,
                    h('div', { className: 'dsh-atlas-outline' }, visibleOutline.map((entry) => h('button', {
                      key: entry.turn, type: 'button', className: 'dsh-atlas-outline-item', title: entry.prompt,
                      'aria-busy': navigation.status === 'loading' && navigation.entry?.turn === entry.turn,
                      onClick: () => handleNavigate(entry),
                    },
                      h('span', { className: 'dsh-atlas-turn' }, `#${entry.turn}`),
                      h('span', { className: 'dsh-atlas-outline-copy' },
                        h('span', { className: 'dsh-atlas-prompt' }, entry.prompt || t('untitledTurn')),
                        entry.response === '' ? null : h('span', { className: 'dsh-atlas-response' }, entry.response),
                      ),
                    ))),
                    visibleOutline.length < outline.length
                      ? h('button', { type: 'button', className: 'dsh-atlas-more', onClick: () => setOutlineLimit((count) => count + 100) }, t('showMore'))
                      : null,
                  ),
            )
            : h(React.Fragment, null,
              h('div', { className: 'dsh-atlas-toolbar' },
                h('input', {
                  className: 'dsh-atlas-search', value: query, 'aria-label': t('searchPlaceholder'),
                  placeholder: t('searchPlaceholder'), onChange: (event) => setQuery(event.target.value),
                }),
                h('button', { type: 'button', className: 'dsh-atlas-primary', onClick: startNew }, t('newPrompt')),
                h('button', {
                  type: 'button', className: confirmClear ? 'dsh-atlas-mini dsh-atlas-danger' : 'dsh-atlas-mini',
                  onClick: clearAll, disabled: prompts.length === 0,
                }, confirmClear ? t('confirmClear') : t('clearAll')),
              ),
              storageMode !== 'ok' ? h('div', { className: 'dsh-atlas-notice', role: 'status' },
                h('span', null, storageMode === 'corrupt' ? t('storageCorrupt') : t('memoryOnly')),
                storageMode === 'corrupt'
                  ? h('button', { type: 'button', className: 'dsh-atlas-mini', onClick: resetInvalid }, t('resetInvalid'))
                  : null,
              ) : null,
              h('div', { className: 'dsh-atlas-scroll' },
                editing !== null ? renderEditor() : variablePrompt !== null ? renderVariables() : renderPromptList(),
                h('div', { className: 'dsh-atlas-local-note' }, t('localOnly')),
              ),
            ),
        ),
        status === '' ? null : h('div', { className: 'dsh-atlas-status', role: 'status' }, status),
      );
    }

    function AtlasButton({ open, visible, t }) {
      if (visible === false) return null;
      return h('button', { type: 'button', className: 'dsh-atlas-open', onClick: open, title: t('openPanel'), 'aria-label': t('openPanel') },
        h(AtlasGlyph, { size: 16 }),
        h('span', null, t('shortTitle')),
      );
    }

    async function navigateToTurn(ctx, sessionId, entry) {
      try {
        const binding = ctx.sessions.binding(sessionId);
        if (binding === undefined) return { ok: false, reason: 'session' };
        if (ctx.uiSession.adapter.current.getSnapshot()?.key !== sessionId) return { ok: false, reason: 'session-changed' };

        // Prefer DSH's own turn rail: it owns loaded/unloaded navigation and history paging.
        const rail = findTurnRail(sessionId);
        if (rail !== null) {
          const projected = binding.session.projections.faceOf('turnOutline').getSnapshot();
          const index = Array.isArray(projected) ? projected.findIndex((item) => item.turn === entry.turn) : -1;
          if (index >= 0) {
            const scroller = rail.querySelector('div');
            const itemHeight = railItemHeight(rail);
            if (scroller !== null) scroller.scrollTop = Math.max(0, index * itemHeight - itemHeight * 2);
            const button = await waitFor(() => rail.querySelector(`button[data-index="${index}"]`), 1200, 50);
            if (button !== null && ctx.uiSession.adapter.current.getSnapshot()?.key === sessionId) {
              button.click();
              return { ok: true, method: 'rail', pending: true };
            }
          }
        }

        // Fallback for a missing rail: load the turn, then scroll a visible main-chat row.
        let element = findVisibleTurnElement(sessionId, entry.turn);
        if (element === null) {
          try {
            await binding.session.loadThrough(entry.seq);
          } catch (_error) {
            // The turn may already be loaded; the DOM wait below is the fallback.
          }
          element = await waitFor(() => findVisibleTurnElement(sessionId, entry.turn), 4000, 80);
        }
        if (element === null) return { ok: false, reason: 'not-found' };
        if (ctx.uiSession.adapter.current.getSnapshot()?.key !== sessionId) return { ok: false, reason: 'session-changed' };
        const reducedMotion = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
        element.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
        return { ok: true, method: 'dom' };
      } catch (error) {
        console.error('[dsh-atlas] outline navigation failed', error);
        return { ok: false, reason: 'error' };
      }
    }

    return {
      inject: ['slots', 'sessions', 'uiSession', 'locale', 'sidebarRightTabs', 'sidebarRight'],
      apply(ctx) {
        const t = ctx.locale.bind(NS);
        ctx.effect(() => ctx.locale.register(NS, { zh, en }));
        ctx.effect(() => ctx.sidebarRightTabs.register({
          id: ID,
          kind: KIND,
          priority: 'extension',
          title: () => t('title'),
          guide: [{
            id: 'atlas',
            order: 40,
            title: () => t('title'),
            description: () => t('description'),
            icon: AtlasGlyph,
          }],
        }));
        ctx.effect(() => ctx.slots.inject('sidebar.right.pane.tab', () => ctx.slots.register({
          name: 'sidebar.right.pane.tab',
          key: ID,
          locale: NS,
          inject: (sessionId) => {
            const binding = ctx.sessions.binding(sessionId);
            const projection = binding?.session.projections.faceOf('turnOutline');
            const source = projection === undefined ? null : {
              getSnapshot: () => projection.getSnapshot(),
              subscribe: (listener) => projection.subscribe(listener),
            };
            return {
              sessionId,
              useOutline: source === null
                ? function useMissingOutline() { return null; }
                : function useAtlasOutline() {
                  const value = React.useSyncExternalStore(source.subscribe, source.getSnapshot);
                  return value === undefined ? null : value;
                },
              navigateToTurn: (entry) => navigateToTurn(ctx, sessionId, entry),
              collapseSidebar: () => {
                if (ctx.sidebarRight.isExpanded()) ctx.sidebarRight.toggleExpanded();
              },
            };
          },
        }, AtlasPanel)));
        ctx.effect(() => ctx.slots.inject('conversation.composer.dock', () => ctx.slots.register({
          name: 'conversation.composer.dock',
          id: 'atlas.open',
          order: 50,
          locale: NS,
          inject: (sessionId) => {
            const binding = ctx.sessions.binding(sessionId);
            const visible = binding?.session.getSnapshot().subagent === null;
            return {
              visible,
              open: () => ctx.sidebarRight.openTabIn(sessionId, KIND),
            };
          },
        }, AtlasButton)));
      },
    };
  },
});
