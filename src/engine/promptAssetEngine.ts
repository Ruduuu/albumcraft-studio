// Prompt-to-Asset Generator for AlbumCraft Studio
// Synthesizes studio-grade editorial SVGs offline, or connects to local Ollama / custom LLM API.

export interface GeneratedAssetResult {
  name: string;
  svg: string;
  width: number;
  height: number;
  mode: 'offline-procedural' | 'ollama' | 'custom-api';
  explanation: string;
}

export interface AssistantConfig {
  provider: 'offline' | 'ollama' | 'openai-compatible';
  ollamaUrl: string;
  ollamaModel: string;
  apiUrl: string;
  apiKey: string;
  apiModel: string;
}

const CONFIG_KEY = 'albumcraft_assistant_config';

export function loadAssistantConfig(): AssistantConfig {
  try {
    const raw = localStorage.getItem(CONFIG_KEY);
    if (raw) return JSON.parse(raw) as AssistantConfig;
  } catch {
    // ignore
  }
  return {
    provider: 'offline',
    ollamaUrl: 'http://localhost:11434',
    ollamaModel: 'llama3.2',
    apiUrl: 'https://api.openai.com/v1/chat/completions',
    apiKey: '',
    apiModel: 'gpt-4o-mini',
  };
}

export function saveAssistantConfig(cfg: AssistantConfig): void {
  localStorage.setItem(CONFIG_KEY, JSON.stringify(cfg));
}

const COLOR_MAP: Record<string, { primary: string; secondary: string; text: string }> = {
  gold: { primary: '#c5a467', secondary: '#e5c784', text: '#c5a467' },
  champagne: { primary: '#c5a467', secondary: '#f1e5cd', text: '#c5a467' },
  royal: { primary: '#c5a467', secondary: '#591824', text: '#f6efe4' },
  crimson: { primary: '#7a1924', secondary: '#c5a467', text: '#f4d88c' },
  maroon: { primary: '#5c1420', secondary: '#c5a467', text: '#f4d88c' },
  blush: { primary: '#d49b9e', secondary: '#f1dfdf', text: '#7d4f52' },
  rose: { primary: '#c97a7e', secondary: '#ebd1d2', text: '#6e3f43' },
  sage: { primary: '#8a9685', secondary: '#dce5d8', text: '#3e4a3b' },
  emerald: { primary: '#1d3930', secondary: '#c5a467', text: '#f3e5c8' },
  terracotta: { primary: '#c67d63', secondary: '#ead6c8', text: '#5e3528' },
  navy: { primary: '#151c24', secondary: '#c5a467', text: '#f5efe6' },
  ivory: { primary: '#dfd3c3', secondary: '#c5a467', text: '#3a3028' },
  black: { primary: '#181411', secondary: '#c5a467', text: '#f3e5c8' },
  white: { primary: '#f5f2ed', secondary: '#c5a467', text: '#2b2520' },
};

function extractColors(prompt: string): { primary: string; secondary: string; text: string } {
  const hexMatches = prompt.match(/#[0-9a-fA-F]{6}/g);
  if (hexMatches && hexMatches.length >= 1) {
    return {
      primary: hexMatches[0],
      secondary: hexMatches[1] || '#c5a467',
      text: hexMatches[0],
    };
  }
  const lower = prompt.toLowerCase();
  const matched: Array<{ primary: string; secondary: string; text: string }> = [];
  for (const [key, val] of Object.entries(COLOR_MAP)) {
    if (lower.includes(key)) matched.push(val);
  }
  if (matched.length >= 2) {
    return { primary: matched[0].primary, secondary: matched[1].primary, text: matched[0].text };
  }
  if (matched.length === 1) return matched[0];
  return COLOR_MAP.gold;
}

function extractLabel(prompt: string): string {
  const quoted = prompt.match(/["']([^"']{2,34})["']/);
  if (quoted) return quoted[1].toUpperCase();
  const lower = prompt.toLowerCase();
  if (lower.includes('shubh vivah')) return 'SHUBH VIVAH';
  if (lower.includes('save the date')) return 'SAVE THE DATE';
  if (lower.includes('haldi')) return 'HALDI';
  if (lower.includes('mehndi')) return 'MEHNDI';
  if (lower.includes('sangeet')) return 'SANGEET';
  if (lower.includes('birthday')) return 'CELEBRATION';
  if (lower.includes('baby')) return 'WELCOME LITTLE ONE';
  if (lower.includes('engagement')) return 'THE ENGAGEMENT';
  if (lower.includes('wedding')) return 'FOREVER & ALWAYS';
  return 'TIMELESS MEMORIES';
}

function escapeXml(str: string): string {
  return str.replace(/[<>&'"]/g, (c) =>
    c === '<' ? '&lt;' : c === '>' ? '&gt;' : c === '&' ? '&amp;' : c === '\'' ? '&apos;' : '&quot;'
  );
}

export function sanitizeSvg(raw: string): string | null {
  const match = raw.match(/<svg[\s\S]*?<\/svg>/i);
  if (!match) return null;
  let svg = match[0];
  svg = svg.replace(/<script[\s\S]*?<\/script>/gi, '');
  svg = svg.replace(/\son\w+="[^"]*"/gi, '').replace(/\son\w+='[^']*'/gi, '');
  if (!svg.includes('xmlns=')) {
    svg = svg.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"');
  }
  return svg;
}

export function generateProceduralAsset(prompt: string): GeneratedAssetResult {
  const lower = prompt.toLowerCase();
  const colors = extractColors(prompt);
  const label = escapeXml(extractLabel(prompt));

  if (lower.includes('mandala') || lower.includes('rangoli')) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160"><g fill="none" stroke="${colors.primary}" stroke-width="0.95"><circle cx="80" cy="80" r="68"/><circle cx="80" cy="80" r="59" stroke-dasharray="1.5 3.5"/><circle cx="80" cy="80" r="46"/><circle cx="80" cy="80" r="28"/><circle cx="80" cy="80" r="10"/><path d="M80 12 Q89 38 80 54 Q71 38 80 12 Z M80 148 Q89 122 80 106 Q71 122 80 148 Z M12 80 Q38 71 54 80 Q38 89 12 80 Z M148 80 Q122 71 106 80 Q122 89 148 80 Z M32 32 Q54 46 62 62 Q46 54 32 32 Z M128 32 Q106 46 98 62 Q114 54 128 32 Z M32 128 Q54 114 62 98 Q46 106 32 128 Z M128 128 Q106 114 98 98 Q114 106 128 128 Z"/></g></svg>`;
    return {
      name: 'Fine Foil Mandala',
      svg,
      width: 240,
      height: 240,
      mode: 'offline-procedural',
      explanation: `Generated an intricate hairline mandala in ${colors.primary}.`,
    };
  }

  if (lower.includes('floral') || lower.includes('flower') || lower.includes('rose') || lower.includes('botanical') || lower.includes('leaf')) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 180"><g fill="none" stroke="${colors.primary}" stroke-width="1.15" stroke-linecap="round"><path d="M22 156 C32 96 68 48 138 22"/><path d="M50 94 C36 86 34 70 44 64 C54 72 54 84 50 94 Z" fill="${colors.primary}" fill-opacity="0.12"/><path d="M82 60 C74 44 80 30 92 30 C96 42 92 52 82 60 Z" fill="${colors.primary}" fill-opacity="0.12"/><path d="M64 88 C78 88 88 98 84 108 C72 108 66 99 64 88 Z" fill="${colors.secondary}" fill-opacity="0.18"/></g></svg>`;
    return {
      name: 'Botanical Line Flourish',
      svg,
      width: 210,
      height: 230,
      mode: 'offline-procedural',
      explanation: `Generated a fine-art botanical stem in ${colors.primary}.`,
    };
  }

  if (lower.includes('frame') || lower.includes('border') || lower.includes('arch')) {
    const isArch = lower.includes('arch');
    const svg = isArch
      ? `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 200"><path d="M16 188 L16 86 C16 54 44 34 80 14 C116 34 144 54 144 86 L144 188 Z" fill="none" stroke="${colors.primary}" stroke-width="1.6"/><path d="M23 181 L23 89 C23 61 48 43 80 25 C112 43 137 61 137 89 L137 181 Z" fill="none" stroke="${colors.secondary}" stroke-width="0.7" stroke-opacity="0.7"/></svg>`
      : `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 250"><rect x="10" y="10" width="340" height="230" fill="none" stroke="${colors.primary}" stroke-width="1.4"/><rect x="18" y="18" width="324" height="214" fill="none" stroke="${colors.secondary}" stroke-width="0.6" stroke-opacity="0.7"/></svg>`;
    return {
      name: isArch ? 'Architectural Arch Frame' : 'Gallery Hairline Frame',
      svg,
      width: isArch ? 220 : 360,
      height: isArch ? 275 : 250,
      mode: 'offline-procedural',
      explanation: `Generated an editorial ${isArch ? 'palace arch' : 'double hairline'} frame in ${colors.primary}.`,
    };
  }

  if (lower.includes('wash') || lower.includes('glow') || lower.includes('watercolor') || lower.includes('gradient')) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180"><defs><radialGradient id="g1" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="${colors.primary}" stop-opacity="0.42"/><stop offset="65%" stop-color="${colors.secondary}" stop-opacity="0.16"/><stop offset="100%" stop-color="${colors.secondary}" stop-opacity="0"/></radialGradient></defs><ellipse cx="160" cy="90" rx="146" ry="78" fill="url(#g1)"/></svg>`;
    return {
      name: 'Ambient Watercolor Glow',
      svg,
      width: 320,
      height: 180,
      mode: 'offline-procedural',
      explanation: `Generated a soft translucent watercolor wash in ${colors.primary}.`,
    };
  }

  if (lower.includes('divider') || lower.includes('line')) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 30"><line x1="12" y1="15" x2="144" y2="15" stroke="${colors.primary}" stroke-width="0.9"/><line x1="176" y1="15" x2="308" y2="15" stroke="${colors.primary}" stroke-width="0.9"/><polygon points="160,9 166,15 160,21 154,15" fill="none" stroke="${colors.primary}" stroke-width="1"/></svg>`;
    return {
      name: 'Editorial Diamond Rule',
      svg,
      width: 320,
      height: 30,
      mode: 'offline-procedural',
      explanation: `Generated a minimal hairline divider in ${colors.primary}.`,
    };
  }

  if (lower.includes('crest') || lower.includes('monogram') || lower.includes('seal')) {
    const initials = label.slice(0, 7);
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160"><circle cx="80" cy="80" r="62" fill="none" stroke="${colors.primary}" stroke-width="1"/><circle cx="80" cy="80" r="56" fill="none" stroke="${colors.secondary}" stroke-width="0.5" stroke-opacity="0.7"/><text x="80" y="86" fill="${colors.primary}" font-family="Cormorant Garamond, Georgia, serif" font-style="italic" font-size="22" letter-spacing="2" text-anchor="middle">${initials}</text><text x="80" y="110" fill="${colors.primary}" font-family="Montserrat, sans-serif" font-size="8" letter-spacing="3" text-anchor="middle">2026</text></svg>`;
    return {
      name: `Crest: ${initials}`,
      svg,
      width: 180,
      height: 180,
      mode: 'offline-procedural',
      explanation: `Generated an editorial crest for "${initials}" in ${colors.primary}.`,
    };
  }

  // Default: Minimalist Editorial Typography Lockup Stamp
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 68"><line x1="18" y1="14" x2="262" y2="14" stroke="${colors.primary}" stroke-width="0.8"/><text x="140" y="41" fill="${colors.primary}" font-family="Cinzel, Cormorant Garamond, Georgia, serif" font-size="18" letter-spacing="4" text-anchor="middle">${label}</text><line x1="18" y1="53" x2="262" y2="53" stroke="${colors.primary}" stroke-width="0.8"/></svg>`;
  return {
    name: `Stamp: ${label}`,
    svg,
    width: 280,
    height: 68,
    mode: 'offline-procedural',
    explanation: `Generated a clean editorial typography stamp ("${label}") in ${colors.primary}.`,
  };
}

export async function generateAssetFromPrompt(
  prompt: string,
  config: AssistantConfig
): Promise<GeneratedAssetResult> {
  const systemInstruction =
    'You are a luxury print album graphic designer. Reply ONLY with a single minimalist, editorial <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240">...</svg> (fine line art, thin foil geometry, or refined typography). No cartoons, no markdown fences, no scripts.';

  if (config.provider === 'ollama') {
    try {
      const res = await fetch(`${config.ollamaUrl.replace(/\/$/, '')}/api/generate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: config.ollamaModel || 'llama3.2',
          prompt: `${systemInstruction}\nUser request: ${prompt}`,
          stream: false,
        }),
      });
      if (res.ok) {
        const data = (await res.json()) as { response?: string };
        const cleanSvg = sanitizeSvg(data.response || '');
        if (cleanSvg) {
          return {
            name: `Ollama: ${prompt.slice(0, 24)}`,
            svg: cleanSvg,
            width: 220,
            height: 220,
            mode: 'ollama',
            explanation: `Generated via local Ollama model (${config.ollamaModel}).`,
          };
        }
      }
    } catch {
      // Fall through to offline procedural generator
    }
  }

  if (config.provider === 'openai-compatible' && config.apiKey.trim()) {
    try {
      const res = await fetch(config.apiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${config.apiKey.trim()}`,
        },
        body: JSON.stringify({
          model: config.apiModel || 'gpt-4o-mini',
          messages: [
            { role: 'system', content: systemInstruction },
            { role: 'user', content: prompt },
          ],
          temperature: 0.7,
        }),
      });
      if (res.ok) {
        const data = (await res.json()) as {
          choices?: Array<{ message?: { content?: string } }>;
        };
        const content = data.choices?.[0]?.message?.content || '';
        const cleanSvg = sanitizeSvg(content);
        if (cleanSvg) {
          return {
            name: `AI: ${prompt.slice(0, 24)}`,
            svg: cleanSvg,
            width: 220,
            height: 220,
            mode: 'custom-api',
            explanation: `Generated via connected model (${config.apiModel}).`,
          };
        }
      }
    } catch {
      // Fall through to offline procedural generator
    }
  }

  return generateProceduralAsset(prompt);
}
