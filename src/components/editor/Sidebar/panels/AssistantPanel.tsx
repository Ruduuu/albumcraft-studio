import { useState, useRef, useEffect } from 'react';
import { Bot, Send, Plus, BookmarkPlus, Settings, Sparkles, Loader2 } from 'lucide-react';
import { useEditorStore } from '../../../../store/editorStore';
import { useHistoryStore } from '../../../../store/historyStore';
import { svgToDataUrl } from '../../../../assets/assetLibrary';
import {
  generateAssetFromPrompt,
  loadAssistantConfig,
  saveAssistantConfig,
  type AssistantConfig,
  type GeneratedAssetResult,
} from '../../../../engine/promptAssetEngine';
import { generateId } from '../../../../utils/helpers';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  asset?: GeneratedAssetResult;
}

const EXAMPLE_PROMPTS = [
  'Royal crimson & gold mandala',
  'Fine botanical rose line art',
  'Gold "Save the Date" wedding crest',
  'Minimal champagne "Chapter One" folio stamp',
  'Golden hour light leak studio wash',
  'Palace gold arch frame outline',
];

const CUSTOM_ASSETS_KEY = 'albumcraft_custom_assets';

export default function AssistantPanel() {
  const editorStore = useEditorStore();
  const historyStore = useHistoryStore();

  const [config, setConfig] = useState<AssistantConfig>(() => loadAssistantConfig());
  const [showConfig, setShowConfig] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [savedIds, setSavedIds] = useState<Record<string, boolean>>({});
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      text: 'Describe any graphic, sticker, frame, mandala, floral corner, or badge! Works 100% offline with our procedural SVG engine, or connect a local Ollama / custom LLM in Settings.',
    },
  ]);

  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async (promptText?: string) => {
    const prompt = (promptText ?? input).trim();
    if (!prompt || loading) return;

    if (!promptText) setInput('');
    const userMsg: ChatMessage = { id: generateId(), role: 'user', text: prompt };
    setMessages((prev) => [...prev, userMsg]);
    setLoading(true);

    try {
      const result = await generateAssetFromPrompt(prompt, config);
      const botMsg: ChatMessage = {
        id: generateId(),
        role: 'assistant',
        text: `${result.explanation} (${result.mode === 'offline-procedural' ? 'Offline Engine' : result.mode})`,
        asset: result,
      };
      setMessages((prev) => [...prev, botMsg]);
    } finally {
      setLoading(false);
    }
  };

  const addGeneratedToCanvas = (asset: GeneratedAssetResult) => {
    const dataUrl = svgToDataUrl(asset.svg);
    const id = editorStore.addImageElement(dataUrl, 150, 150, asset.width, asset.height);
    editorStore.updateElement(id, { name: asset.name });
    if (editorStore.currentPageData) {
      historyStore.pushHistory(editorStore.currentPageData, `Add generated: ${asset.name}`);
    }
  };

  const saveGeneratedToAssets = (msgId: string, asset: GeneratedAssetResult) => {
    try {
      const raw = localStorage.getItem(CUSTOM_ASSETS_KEY);
      const existing = raw ? JSON.parse(raw) : [];
      const entry = {
        id: generateId(),
        name: asset.name,
        folder: 'AI Generated',
        dataUrl: svgToDataUrl(asset.svg),
      };
      localStorage.setItem(CUSTOM_ASSETS_KEY, JSON.stringify([entry, ...existing]));
      setSavedIds((prev) => ({ ...prev, [msgId]: true }));
    } catch {
      // ignore
    }
  };

  const updateCfg = (patch: Partial<AssistantConfig>) => {
    const next = { ...config, ...patch };
    setConfig(next);
    saveAssistantConfig(next);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden' }}>
      {/* Header */}
      <div
        style={{
          padding: '8px 10px',
          borderBottom: '1px solid var(--border-subtle)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexShrink: 0,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <Bot size={15} color="var(--accent-primary)" />
          <span style={{ fontSize: 12, fontWeight: 600 }}>Asset Creator Bot</span>
        </div>
        <button
          className={`btn-ghost ${showConfig ? 'active' : ''}`}
          style={{ padding: 4 }}
          onClick={() => setShowConfig((v) => !v)}
          title="AI Engine Settings (Offline / Ollama / API)"
        >
          <Settings size={14} />
        </button>
      </div>

      {/* Optional Engine Settings Drawer */}
      {showConfig && (
        <div
          style={{
            padding: 10,
            background: 'var(--bg-secondary)',
            borderBottom: '1px solid var(--border-subtle)',
            display: 'flex',
            flexDirection: 'column',
            gap: 8,
            fontSize: 11,
            flexShrink: 0,
          }}
        >
          <label className="sidebar-label" style={{ marginBottom: 0 }}>Generator Mode</label>
          <select
            className="select-field"
            style={{ fontSize: 11 }}
            value={config.provider}
            onChange={(e) => updateCfg({ provider: e.target.value as AssistantConfig['provider'] })}
          >
            <option value="offline">Offline Procedural SVG (Default, No Internet)</option>
            <option value="ollama">Local Ollama LLM (Free, Offline)</option>
            <option value="openai-compatible">Custom OpenAI-Compatible API Key</option>
          </select>

          {config.provider === 'ollama' && (
            <>
              <input
                className="input-field"
                style={{ fontSize: 11 }}
                placeholder="Ollama URL (http://localhost:11434)"
                value={config.ollamaUrl}
                onChange={(e) => updateCfg({ ollamaUrl: e.target.value })}
              />
              <input
                className="input-field"
                style={{ fontSize: 11 }}
                placeholder="Model (e.g. llama3.2, qwen2.5)"
                value={config.ollamaModel}
                onChange={(e) => updateCfg({ ollamaModel: e.target.value })}
              />
            </>
          )}

          {config.provider === 'openai-compatible' && (
            <>
              <input
                className="input-field"
                style={{ fontSize: 11 }}
                placeholder="Endpoint URL"
                value={config.apiUrl}
                onChange={(e) => updateCfg({ apiUrl: e.target.value })}
              />
              <input
                type="password"
                className="input-field"
                style={{ fontSize: 11 }}
                placeholder="API Key"
                value={config.apiKey}
                onChange={(e) => updateCfg({ apiKey: e.target.value })}
              />
              <input
                className="input-field"
                style={{ fontSize: 11 }}
                placeholder="Model name"
                value={config.apiModel}
                onChange={(e) => updateCfg({ apiModel: e.target.value })}
              />
            </>
          )}
        </div>
      )}

      {/* Quick Prompt Chips */}
      <div
        style={{
          padding: '6px 8px',
          display: 'flex',
          gap: 4,
          overflowX: 'auto',
          borderBottom: '1px solid var(--border-subtle)',
          flexShrink: 0,
        }}
      >
        {EXAMPLE_PROMPTS.map((ex) => (
          <button
            key={ex}
            onClick={() => void handleSend(ex)}
            style={{
              flexShrink: 0,
              padding: '3px 8px',
              borderRadius: 12,
              fontSize: 10,
              background: 'var(--bg-secondary)',
              border: '1px solid var(--border-default)',
              color: 'var(--text-secondary)',
              cursor: 'pointer',
              whiteSpace: 'nowrap',
            }}
          >
            <Sparkles size={9} style={{ marginRight: 3, verticalAlign: 'middle', color: 'var(--accent-primary)' }} />
            {ex}
          </button>
        ))}
      </div>

      {/* Chat Messages */}
      <div
        ref={scrollRef}
        style={{
          flex: 1,
          overflowY: 'auto',
          padding: 10,
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
        }}
      >
        {messages.map((m) => (
          <div
            key={m.id}
            style={{
              alignSelf: m.role === 'user' ? 'flex-end' : 'flex-start',
              maxWidth: '94%',
              background: m.role === 'user' ? 'var(--accent-muted)' : 'var(--bg-secondary)',
              border: `1px solid ${m.role === 'user' ? 'rgba(201,168,76,0.4)' : 'var(--border-subtle)'}`,
              borderRadius: 8,
              padding: '8px 10px',
              fontSize: 11,
              color: 'var(--text-primary)',
              lineHeight: 1.45,
            }}
          >
            <div>{m.text}</div>
            {m.asset && (
              <div style={{ marginTop: 8 }}>
                <div
                  style={{
                    background: '#121212',
                    borderRadius: 6,
                    padding: 8,
                    display: 'flex',
                    justifyContent: 'center',
                    border: '1px solid var(--border-default)',
                  }}
                >
                  <img
                    src={svgToDataUrl(m.asset.svg)}
                    alt={m.asset.name}
                    style={{ maxWidth: '100%', maxHeight: 110, objectFit: 'contain' }}
                  />
                </div>
                <div style={{ display: 'flex', gap: 6, marginTop: 6 }}>
                  <button
                    className="btn-primary"
                    style={{ flex: 1, padding: '5px 8px', fontSize: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4 }}
                    onClick={() => addGeneratedToCanvas(m.asset!)}
                  >
                    <Plus size={11} /> Add to Page
                  </button>
                  <button
                    className="btn-secondary"
                    style={{ padding: '5px 8px', fontSize: 10, display: 'flex', alignItems: 'center', gap: 4 }}
                    onClick={() => saveGeneratedToAssets(m.id, m.asset!)}
                    disabled={savedIds[m.id]}
                  >
                    <BookmarkPlus size={11} />
                    {savedIds[m.id] ? 'Saved' : 'Save'}
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
        {loading && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, color: 'var(--text-muted)' }}>
            <Loader2 size={13} style={{ animation: 'spin 0.7s linear infinite' }} /> Generating asset...
          </div>
        )}
      </div>

      {/* Prompt Input */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          void handleSend();
        }}
        style={{
          padding: 8,
          borderTop: '1px solid var(--border-subtle)',
          display: 'flex',
          gap: 6,
          flexShrink: 0,
        }}
      >
        <input
          className="input-field"
          placeholder='e.g. "pink floral heart" or "gold Haldi badge"'
          value={input}
          onChange={(e) => setInput(e.target.value)}
          style={{ fontSize: 11 }}
        />
        <button
          type="submit"
          className="btn-primary"
          disabled={!input.trim() || loading}
          style={{ padding: '6px 10px', display: 'flex', alignItems: 'center' }}
          title="Generate Asset"
        >
          <Send size={13} />
        </button>
      </form>
    </div>
  );
}
